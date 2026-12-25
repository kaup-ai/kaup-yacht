// Offline asset preparation after reviewing source updates. Requires libwebp.
// The public originals are read-only. Rebuild small, uncropped, versioned
// delivery sizes. No service, external URL, or runtime encoder is involved.
import { execFileSync } from 'node:child_process'
import {
  existsSync,
  readFileSync,
  readdirSync,
  mkdirSync,
  writeFileSync,
  unlinkSync,
} from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { fleet, galleryOf } from '../shared/utils/fleet.ts'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dir = join(root, 'public', 'responsive')
const check = process.argv.includes('--check')
const meta = {},
  original = {},
  referenced = new Set()
const publicFiles = new Set(fleet.flatMap(galleryOf))
const photos = readdirSync(join(root, 'public', 'images'), { recursive: true })
  .map((p) => '/images/' + p)
  .filter((p) => /\.webp$/.test(p))
  .sort()
function measure(buf) {
  const tag = buf.toString('ascii', 12, 16)
  if (tag === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff]
  if (tag === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)]
  if (tag === 'VP8L')
    return [1 + (buf.readUInt16LE(21) & 0x3fff), 1 + ((buf.readUInt32LE(21) >>> 14) & 0x3fff)]
  throw new Error('Missing WebP dimensions')
}
if (!check) mkdirSync(dir, { recursive: true })
for (const src of photos) {
  const path = join(root, 'public', src)
  const bytes = readFileSync(path)
  const [width, height] = measure(bytes)
  original[src] = [width, height]
  if (!publicFiles.has(src) && !/^\/images\/(categories|scenes)\//.test(src)) continue
  const id = createHash('sha256').update(bytes).digest('hex').slice(0, 12)
  const sizes = []
  for (const size of [160, 480, 840]) {
    if (size > width * 0.85 || bytes.length < size * 45) continue
    const name = id + '-' + size + '.webp'
    const out = join(dir, name)
    if (!check && !existsSync(out))
      execFileSync('cwebp', [
        '-quiet',
        '-mt',
        '-q',
        size === 160 ? '74' : '83',
        '-resize',
        String(size),
        '0',
        path,
        '-o',
        out,
      ])
    const variant = readFileSync(out)
    const [w, h] = measure(variant)
    if (w !== size || Math.abs((w * height) / width - h) > 1)
      throw Error('Invalid dimensions: ' + out)
    referenced.add(name)
    sizes.push(size)
  }
  if (sizes.length) meta[src] = [id, ...sizes]
}
for (const stale of readdirSync(dir))
  if (/^[\da-f]{12}-\d+\.webp$/.test(stale) && !referenced.has(stale)) {
    if (check) throw new Error('Unreferenced derivative: ' + stale)
    unlinkSync(join(dir, stale))
  }
for (const [name, data] of Object.entries({
  'media-dimensions': original,
  'media-variants': meta,
})) {
  const path = join(root, 'app/utils', name + '.ts')
  const code =
    'export default {\n' +
    Object.entries(data)
      .map(
        ([src, row]) =>
          "  '" +
          src +
          "': [" +
          row.map((n) => (typeof n === 'string' ? "'" + n + "'" : n)).join(', ') +
          '],',
      )
      .join('\n') +
    '\n}\n'
  if (check) {
    if (readFileSync(path, 'utf8') !== code) throw new Error('Out of date: ' + path)
  } else writeFileSync(path, code)
}
console.log({ originals: photos.length, variants: referenced.size })
