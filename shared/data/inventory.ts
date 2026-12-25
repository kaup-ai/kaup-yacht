import { products } from './products.ts'
import { suppliers } from './suppliers.ts'
import { titleOf } from './buyerCategories.ts'
import type { Boat } from '../types/catalog.ts'

// Keep the full source records out of the browser, including profiles,
// unpublished entries, sample descriptions, compliance and trade fields.
const allowed = new Set(
  suppliers.filter((s) => !s.demo && s.source === 'brochure').map((s) => s.slug),
)
export const fleet: Boat[] = products
  .filter(
    (p) =>
      p.category_id === 'boats' && p.status === 'published' && allowed.has(p.supplier.supplierSlug),
  )
  .map((p) => ({
    id: p.id,
    slug: p.slug,
    category_id: p.category_id,
    subcategory_id: p.subcategory_id,
    i18n: {
      en: { title: titleOf(p, 'en'), description: p.i18n.en.description },
      zh: { title: titleOf(p, 'zh'), description: p.i18n.zh.description },
    },
    parameters: p.parameters,
    media: p.media,
    updated_at: p.updated_at,
    series: p.supplier.supplierSlug === 'poseidon' && p.parameters.length == null,
  }))
export const retiredSamples = products
  .filter((p) => p.category_id !== 'boats')
  .map(({ id, slug, category_id }) => ({ id, slug, category_id }))
