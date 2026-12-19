export const DEFAULT_SITE_URL = 'https://kaupyacht.com'

export const CATEGORY_SLUGS = ['boats', 'equipment', 'coatings', 'services'] as const

export const KNOWLEDGE_SLUGS = [
  'boat-selection-parameters',
  'hull-material-frp-aluminum',
  'propulsion-outboard-inboard',
  'equipment-compatibility',
  'coatings-afs-voc-compliance',
  'rfq-export-delivery-checklist',
  'brochure-missing-specs',
] as const

export function sitePath(locale: string, path: string): string {
  const normalized = path === '/' || path === '' ? '' : path.startsWith('/') ? path : '/' + path
  return locale === 'zh' ? '/zh' + (normalized || '') : normalized || '/'
}

export function absoluteUrl(siteUrl: string, locale: string, path: string): string {
  return siteUrl.replace(/\/$/, '') + sitePath(locale, path)
}

export function buildSitemapPaths(
  categorySlugs: readonly string[] = CATEGORY_SLUGS,
  knowledgeSlugs: readonly string[] = KNOWLEDGE_SLUGS,
): string[] {
  const english = [
    '/',
    ...categorySlugs.map((slug) => '/categories/' + slug),
    '/knowledge',
    ...knowledgeSlugs.map((slug) => '/knowledge/' + slug),
  ]
  return [...english, ...english.map((path) => sitePath('zh', path))]
}

export function isIndexablePath(
  pathname: string,
  categorySlugs: readonly string[] = CATEGORY_SLUGS,
  knowledgeSlugs: readonly string[] = KNOWLEDGE_SLUGS,
): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  if (
    normalized === '/' ||
    normalized === '/zh' ||
    normalized === '/knowledge' ||
    normalized === '/zh/knowledge'
  ) {
    return true
  }
  const categoryMatch = normalized.match(/^(?:\/zh)?\/categories\/([^/]+)$/)
  const categorySlug = categoryMatch?.[1]
  if (categorySlug && categorySlugs.includes(categorySlug)) return true
  const knowledgeMatch = normalized.match(/^(?:\/zh)?\/knowledge\/([^/]+)$/)
  const knowledgeSlug = knowledgeMatch?.[1]
  return Boolean(knowledgeSlug && knowledgeSlugs.includes(knowledgeSlug))
}
