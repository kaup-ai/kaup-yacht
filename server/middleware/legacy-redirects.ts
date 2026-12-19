import { resolveLegacyRedirect } from '#shared/utils/legacyRoutes'

export default defineEventHandler((event) => {
  const url = getRequestURL(event)
  const target = resolveLegacyRedirect(url.pathname, url.searchParams)
  if (!target) return
  return sendRedirect(event, target, 302)
})
