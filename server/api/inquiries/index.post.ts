import { parseQuote } from '../../utils/parseQuote'
import { storeQuote } from '../../utils/storeQuote'

// Local burst protection. A live receiver must apply its own distributed limit.
const buckets = new Map<string, { until: number; count: number }>()
function limited(source: string) {
  const now = Date.now()
  if (buckets.size >= 2048)
    for (const [key, row] of buckets) if (row.until <= now) buckets.delete(key)
  let row = buckets.get(source)
  if (!row || row.until <= now) {
    if (!row && buckets.size >= 2048) return true
    row = { count: 0, until: now + 60000 }
    buckets.set(source, row)
  }
  return ++row.count > 20
}

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const invalid = () => createError({ statusCode: 400, statusMessage: 'Invalid inquiry' })
  const unavailable = () =>
    createError({ statusCode: 503, statusMessage: 'Inquiry delivery unavailable' })
  const origin = getRequestHeader(event, 'origin')
  if (
    getRequestHeader(event, 'sec-fetch-site') === 'cross-site' ||
    (origin && origin !== getRequestURL(event).origin) ||
    getRequestHeader(event, 'content-type')?.split(';')[0]?.trim() !== 'application/json'
  )
    throw invalid()
  const bytes = Number(getRequestHeader(event, 'content-length'))
  if (!(bytes > 0 && bytes <= 24000)) throw invalid()
  if (limited(getRequestIP(event) || 'local'))
    throw createError({ statusCode: 429, statusMessage: 'Please retry later' })
  let quote
  try {
    quote = parseQuote(await readBody(event))
  } catch {
    throw invalid()
  }
  const config = useRuntimeConfig(event)
  if (config.public.inquiryMode === 'relay' && String(config.public.previewOnly) === 'false') {
    // Opt-in only. The receiver must persist the lead and return its request ID.
    // An HTTP 2xx alone never counts as a successful delivery.
    const endpoint = String(config.inquiryEndpoint || '')
    const token = String(config.inquiryToken || '')
    if (!endpoint.startsWith('https://') || !token) throw unavailable()
    try {
      const result = await $fetch<{ accepted?: boolean; id?: string }>(endpoint, {
        method: 'POST',
        body: quote,
        redirect: 'error',
        timeout: 8000,
        retry: 0,
        headers: { Authorization: 'Bearer ' + token, 'Idempotency-Key': quote.requestId },
      })
      if (result?.accepted === true && result.id === quote.requestId)
        return { id: quote.requestId, preview: false }
    } catch {
      /* The provider response can contain private information. */
    }
    throw unavailable()
  }
  const dir = process.env.KAUP_LOCAL_INBOX
  if (
    process.env.VERCEL ||
    String(config.public.previewOnly) !== 'true' ||
    !dir ||
    config.public.inquiryMode !== 'local'
  )
    throw unavailable()
  let id
  try {
    id = await storeQuote(dir, quote)
  } catch {
    throw unavailable()
  }
  if (!id) throw createError({ statusCode: 409, statusMessage: 'Use a new inquiry reference' })
  return { id, preview: true }
})
