import { allowIndexing } from '#shared/utils/seo'
export default defineEventHandler((event) => {
  const url = getRequestURL(event)
  if (
    !allowIndexing(useRuntimeConfig(event).public) ||
    /^\/(?:zh\/)?(?:rfq|privacy|shortlist|api)(?:\/|$)/.test(url.pathname)
  ) {
    setResponseHeader(event, 'X-Robots-Tag', 'noindex, noarchive')
  }
  if (/^\/(?:zh\/)?(?:rfq|shortlist|api)(?:\/|$)/.test(url.pathname))
    setResponseHeader(event, 'Cache-Control', 'private, no-store')
  setResponseHeader(event, 'Referrer-Policy', 'strict-origin-when-cross-origin')
  setResponseHeader(event, 'X-Content-Type-Options', 'nosniff')
  setResponseHeader(event, 'Permissions-Policy', 'geolocation=(), camera=(), microphone=()')
})
