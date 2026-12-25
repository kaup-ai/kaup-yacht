import { publicRoot, allowIndexing } from '#shared/utils/seo'
export default defineEventHandler((event) => {
  const site = useRuntimeConfig(event).public
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return allowIndexing(site)
    ? 'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ' +
        publicRoot(site.siteUrl) +
        '/sitemap.xml\n'
    : 'User-agent: *\nDisallow: /\n'
})
