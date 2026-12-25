import { news, exhibitions } from '../data/editorial.ts'
import { knowledgeTopics } from '../data/knowledge.ts'
import { categories } from '../data/taxonomy.ts'
import { reviewedModels } from '../data/review.ts'
import { fleet, PER_PAGE } from './fleet.ts'

export const DEFAULT_SITE_URL = 'https://kaupyachtcom.vercel.app'
export const CATEGORY_SLUGS = categories.map((c) => c.slug)
export const KNOWLEDGE_SLUGS = knowledgeTopics.map((t) => t.slug)
export function sitePath(locale: string, path: string) {
  const normalized = path === '/' || !path ? '' : path.startsWith('/') ? path : '/' + path
  return locale === 'zh' ? '/zh' + normalized : normalized || '/'
}
export function absoluteUrl(siteUrl: string, locale: string, path: string) {
  return siteUrl.replace(/\/+$/, '') + sitePath(locale, path)
}
export function publicRoot(siteUrl: unknown) {
  try {
    const url = new URL(String(siteUrl))
    if (['https:', 'http:'].includes(url.protocol)) return url.origin
  } catch {
    /* A deployment can set its public origin explicitly. */
  }
  return DEFAULT_SITE_URL
}
export function allowIndexing(config: { previewOnly: unknown; siteUrl: unknown }) {
  if (String(config.previewOnly) !== 'false') return false
  try {
    const site = new URL(String(config.siteUrl))
    return (
      site.protocol === 'https:' &&
      site.origin === String(config.siteUrl).replace(/\/+$/, '') &&
      !['localhost', '127.0.0.1', '[::1]'].includes(site.hostname)
    )
  } catch {
    return false
  }
}
export function buildSitemapPaths(
  categorySlugs: readonly string[] = CATEGORY_SLUGS,
  knowledgeSlugs: readonly string[] = KNOWLEDGE_SLUGS,
) {
  const english = [
    '/',
    '/about',
    ...categorySlugs.map((slug) => '/categories/' + slug),
    '/products',
    ...Array.from(
      { length: Math.max(0, Math.ceil(fleet.length / PER_PAGE) - 1) },
      (_, i) => '/products?page=' + (i + 2),
    ),
    ...fleet.filter((p) => reviewedModels.has(p.id)).map((p) => '/products/' + p.slug),
    '/news',
    ...news.map((n) => '/news/' + n.slug),
    '/exhibitions',
    ...exhibitions.map((n) => '/exhibitions/' + n.slug),
    '/knowledge',
    ...knowledgeSlugs.map((slug) => '/knowledge/' + slug),
  ]
  return [...english, ...english.map((path) => sitePath('zh', path))]
}
const crawlable = new Set(buildSitemapPaths())
export function isIndexablePath(path: string) {
  return crawlable.has(path)
}
export function xmlText(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}
