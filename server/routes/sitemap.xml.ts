import { categories } from '#shared/data/taxonomy'
import { knowledgeTopics } from '#shared/data/knowledge'
import { DEFAULT_SITE_URL, buildSitemapPaths } from '#shared/utils/seo'

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const root = String(config.public.siteUrl || DEFAULT_SITE_URL).replace(/\/$/, '')
  const paths = buildSitemapPaths(
    categories.map((category) => category.slug),
    knowledgeTopics.map((topic) => topic.slug),
  )
  const urls = paths
    .map((path) => {
      const isKnowledge = path.includes('/knowledge')
      const changefreq = isKnowledge ? 'monthly' : 'weekly'
      const priority = path === '/' || path === '/zh' ? '1.0' : isKnowledge ? '0.7' : '0.8'
      return (
        '  <url><loc>' +
        escapeXml(root + path) +
        '</loc><changefreq>' +
        changefreq +
        '</changefreq><priority>' +
        priority +
        '</priority></url>'
      )
    })
    .join('\n')
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n')
})
