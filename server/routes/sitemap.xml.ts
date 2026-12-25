import { buildSitemapPaths, publicRoot, sitePath, xmlText, allowIndexing } from '#shared/utils/seo'
import { reading } from '#shared/data/reader'
import { storyFor } from '#shared/utils/publications'
import { boatFor, coverOf } from '#shared/utils/fleet'
export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event).public
  const root = publicRoot(config.siteUrl)
  const paths = allowIndexing(config) ? buildSitemapPaths() : []
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...paths.map((path) => {
      const en = path.replace(/^\/zh(?=\/|$)/, '') || '/'
      const product = boatFor(en.match(/^\/products\/(.+)$/)?.[1])
      const alternates = [
        ['en', en],
        ['zh-CN', sitePath('zh', en)],
        ['x-default', en],
      ]
        .map(
          ([lang, url]) =>
            '<xhtml:link rel="alternate" hreflang="' +
            lang +
            '" href="' +
            xmlText(root + url) +
            '"/>',
        )
        .join('')
      const guide = en.match(/^\/knowledge\/(.+)$/)?.[1]
      const entry = en.match(/^\/(?:news|exhibitions)\/(.+)$/)?.[1]
      const source = product
        ? coverOf(product)
        : guide
          ? reading[guide]?.cover
          : entry
            ? storyFor(entry)?.image
            : undefined
      const image = source
        ? '<image:image><image:loc>' + xmlText(root + source) + '</image:loc></image:image>'
        : ''
      return '<url><loc>' + xmlText(root + path) + '</loc>' + alternates + image + '</url>'
    }),
    '</urlset>',
    '',
  ].join('\n')
})
