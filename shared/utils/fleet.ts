import { fleet } from '../data/inventory.ts'
import { roleOf } from '../data/buyerCategories.ts'
import type { LocaleCode, LocalizedText, Boat, ProductSpec } from '../types/catalog.ts'
export { roleOf, typeOfBoat, titleOf, boatTypes } from '../data/buyerCategories.ts'
export { fleet }
export const PER_PAGE = 9
export const MAX_SELECTION = 6
export type Unit = 'm' | 'ft'
export type Item = { model: string; quantity: number }
export function boatFor(value: unknown) {
  if (typeof value !== 'string') return
  return fleet.find((b) => b.slug === value || b.id === value)
}
export function isSeries(p: Boat) {
  return p.series
}
export function localValue(value: ProductSpec['value'] | undefined, lang: string) {
  return typeof value === 'string' ? value : value?.[lang === 'zh' ? 'zh' : 'en'] || ''
}
export function findSpec(p: Boat, ...keys: string[]) {
  return p.parameters.specs?.find((s) => keys.includes(localValue(s.key, 'en')))
}
export function dimension(value: number, unit: Unit) {
  return unit === 'm' ? String(value) + ' m' : '≈ ' + (value / 0.3048).toFixed(1) + ' ft'
}
export function lengthOf(p: Boat, unit: Unit) {
  const length = p.parameters.length
  return typeof length === 'number' ? dimension(length, unit) : ''
}
export function specLength(p: Boat, unit: Unit, ...keys: string[]) {
  const value = localValue(findSpec(p, ...keys)?.value, 'en')
  if (unit === 'ft' && /^\d+(?:\.\d+)?\s*m$/.test(value)) return dimension(parseFloat(value), unit)
  return value
}
export function widthKind(p: Boat) {
  return findSpec(p, 'Overall width after conversion') ? 'convertedWidth' : 'widthLabel'
}
export function beamOf(p: Boat, unit: Unit) {
  return specLength(p, unit, 'Beam', 'Overall width after conversion')
}
export const materials: Record<string, LocalizedText> = {
  Aluminum: { en: 'Aluminum', zh: '铝合金' },
  FRP: { en: 'Fiberglass (FRP)', zh: '玻璃钢' },
  Steel: { en: 'Steel', zh: '钢质' },
}
export const drives: Record<string, LocalizedText> = {
  diesel: { en: 'Diesel', zh: '柴油' },
  gasoline: { en: 'Gasoline', zh: '汽油' },
  hybrid: { en: 'Hybrid', zh: '混合动力' },
}
export function materialOf(p: Boat, lang: string) {
  return materials[p.parameters.material || '']?.[lang === 'zh' ? 'zh' : 'en'] || ''
}
export function isRendering(p: Boat) {
  return localValue(findSpec(p, 'Illustrations')?.value, 'en').includes('rendering')
}
// Identical first images in two original galleries. Preserve the source files
// and hold both disputed views out of buyer-facing surfaces until confirmed.
export function galleryOf(p: Boat) {
  const images = p.media.filter(
    (path) => !['/images/yachts/ow-53-01.webp', '/images/yachts/ow-x62-01.webp'].includes(path),
  )
  // Lead with the whole hull on cards. The engine close-up stays in its own gallery.
  const exterior = '/images/yachts/haifa-w420e-ob-03.webp'
  if (p.id === 'haifa-w420e-ob' && images.includes(exterior))
    return [exterior, ...images.filter((src) => src !== exterior)]
  return images
}
export function coverOf(p: Boat) {
  return galleryOf(p)[0] || '/images/categories/boats.webp'
}
export function referenceCode(p: Boat) {
  if (isSeries(p)) return p.i18n.en.title.split(' ')[1] || p.id
  if (p.id === 'xigang-115') return '115 ft'
  return p.id
    .replace(/^[^-]+-/, '')
    .replace(/-io$/, ' I/O')
    .replace(/-ob$/, ' OB')
    .replace(/-(45|405)$/, ' · $1 kW')
    .toUpperCase()
    .replace(/ KW$/, ' kW')
}
export function validQuantity(v: unknown): v is number {
  return typeof v === 'number' && Number.isSafeInteger(v) && v >= 1 && v <= 9999
}
export function restoreItems(list: unknown): Item[] {
  if (!Array.isArray(list)) return []
  const items: Item[] = []
  for (const row of list) {
    const boat = boatFor(row?.model)
    if (!boat || !validQuantity(row.quantity) || items.some((i) => i.model === boat.id)) continue
    items.push({ model: boat.id, quantity: row.quantity })
    if (items.length === MAX_SELECTION) break
  }
  return items
}
// Add a comparison as one operation. Never replace a saved quantity or
// partially append a group when the buyer has already filled the shortlist.
export function mergeSelection(current: Item[], models: string[]) {
  const ids = [...new Set(models)]
  if (ids.some((id) => boatFor(id)?.id !== id)) return
  const additions = ids.filter((id) => !current.some((i) => i.model === id))
  if (current.length + additions.length > MAX_SELECTION) return
  return [...current, ...additions.map((model) => ({ model, quantity: 1 }))]
}
export function suggestions(p: Boat, limit = 3) {
  const distance = (q: Boat) => Math.abs((q.parameters.length || 0) - (p.parameters.length || 0))
  const score = (q: Boat) =>
    Number(roleOf(p) === roleOf(q)) * 12 +
    Number(isSeries(p) === isSeries(q)) * 4 +
    Number(Boolean(p.parameters.material) && p.parameters.material === q.parameters.material)
  return fleet
    .filter((q) => q.id !== p.id && roleOf(p) === roleOf(q))
    .sort((a, b) => score(b) - score(a) || distance(a) - distance(b))
    .slice(0, limit)
}
export const uiLanguage = (value: string): LocaleCode => (value === 'zh' ? 'zh' : 'en')
