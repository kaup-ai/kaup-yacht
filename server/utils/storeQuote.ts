import { mkdir, writeFile, link, unlink, readFile, lstat } from 'node:fs/promises'
import { isAbsolute, join, resolve, sep } from 'node:path'
import { randomUUID } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'
import type { Quote } from './parseQuote.ts'
import { isToken } from '../../shared/utils/quote.ts'

// A retried POST must either acknowledge the original record or report an ID
// conflict. Never replace a lead, and never expose an incomplete JSON file.
export async function storeQuote(directory: string, quote: Quote) {
  if (!directory || !isAbsolute(directory) || !isToken(quote.requestId))
    throw Error('Invalid configuration')
  const dir = resolve(directory)
  if (dir === '/' || dir === process.cwd() || dir.startsWith(process.cwd() + sep))
    throw Error('Use an external inbox')
  await mkdir(dir, { recursive: true, mode: 0o700 })
  const stats = await lstat(dir)
  if (!stats.isDirectory() || (stats.mode & 0o077) !== 0) throw Error('Private inbox required')
  const id = quote.requestId
  const tmp = join(dir, '.' + randomUUID() + '.tmp')
  const target = join(dir, id + '.json')
  const record = {
    ...quote,
    id,
    receivedAt: new Date().toISOString(),
    delivery: 'local',
    status: 'new',
  }
  try {
    await writeFile(tmp, JSON.stringify(record, null, 2), { flag: 'wx', mode: 0o600, flush: true })
    try {
      await link(tmp, target)
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err
      const prior = JSON.parse(await readFile(target, 'utf8'))
      const expected = JSON.parse(JSON.stringify(record))
      if (
        !Object.keys(expected)
          .filter((k) => !['receivedAt', 'status'].includes(k))
          .every((k) => isDeepStrictEqual(prior[k], expected[k]))
      )
        return null
    }
    return id
  } finally {
    await unlink(tmp).catch(() => {})
  }
}
