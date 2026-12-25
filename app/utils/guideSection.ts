import { reading } from '#shared/data/reader'
export const guideSections: Record<string, string> = {
  all: 'guideAll',
  comparison: 'guideComparison',
  operations: 'guideOperations',
  systems: 'guideSystems',
  delivery: 'guideDelivery',
}
export const guideSection = (slug: string) =>
  guideSections[reading[slug]?.section || 'all'] || 'guideAll'
export function readingMinutes(slug: string, locale: string) {
  return reading[slug]?.minutes[locale === 'zh' ? 'zh' : 'en'] || 2
}
