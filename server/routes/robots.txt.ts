import { DEFAULT_SITE_URL } from '#shared/utils/seo'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl || DEFAULT_SITE_URL).replace(/\/$/, '')
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return [
    '# KAUP YACHT',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    'Sitemap: ' + siteUrl + '/sitemap.xml',
    '',
  ].join('\n')
})
