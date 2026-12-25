import { photoReference } from '../../shared/utils/photoReference.ts'
import { storyFor } from '../../shared/utils/publications.ts'
import { categories } from '../../shared/data/buyerCategories.ts'
import { knowledgeTopics } from '../../shared/data/knowledge.ts'
import { buyerCountry, inquiryQuestions } from '../../shared/utils/buyerCountry.ts'
import {
  boatFor,
  roleOf,
  restoreItems,
  validQuantity,
  titleOf,
  MAX_SELECTION,
} from '../../shared/utils/fleet.ts'
import type { AttachmentMeta, LocaleCode } from '../../shared/types/catalog.ts'

import {
  CONTACT_LIMITS,
  MAX_FILES,
  isToken,
  validEmail,
  validDate,
} from '../../shared/utils/quote.ts'
import { products } from '../../shared/data/products.ts'

// Resolve ownership only after validating each buyer-selected ID against
// the public fleet. Never accept routing information supplied by a browser.
const origins = new Map(products.map((p) => [p.id, p.supplier.supplierSlug]))

function reject(): never {
  throw new Error('Invalid inquiry')
}
function plain(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
function field(v: unknown, limit: number, required = false, multiline = false) {
  const value = v ?? ''
  if (
    typeof value !== 'string' ||
    value.length > limit ||
    (required && !value.trim()) ||
    Array.from(value).some(
      (char) => char.charCodeAt(0) < 32 && (!multiline || !'\r\n\t'.includes(char)),
    )
  )
    reject()
  return value.trim()
}
function unpackFiles(files: unknown): AttachmentMeta[] {
  if (!Array.isArray(files) || files.length > MAX_FILES) reject()
  return files.map((f) => {
    if (!plain(f) || typeof f.size !== 'number' || !Number.isSafeInteger(f.size) || f.size < 0)
      reject()
    const name = field(f.name, 255, true)
    if (/[\\/]/.test(name)) reject()
    return { name, size: f.size, type: field(f.type, 128) }
  })
}
export function parseQuote(input: unknown, now = new Date()) {
  if (!plain(input) || !isToken(input.requestId) || field(input.website, 0)) reject()
  const company = field(input.company, CONTACT_LIMITS.company, true)
  const email = field(input.email, CONTACT_LIMITS.email, true)
  const country = buyerCountry(input.country)
  const language: LocaleCode = input.language === 'zh' ? 'zh' : 'en'
  if (!country || !validEmail(email) || language !== input.language) reject()
  const category = categories.find((c) => c.id === input.category)
  const type = field(input.type, 80)
  const model = field(input.model, 100)
  const product = boatFor(model)
  const photo = photoReference(product, input.photo)
  const items = input.items ?? []
  const list = restoreItems(items)
  const supplier = field(input.supplier, 80)
  const guide = field(input.guide, 100)
  const story = field(input.story, 100)
  if (
    !category ||
    (type && !category.subcategories.some((s) => s.id === type)) ||
    supplier ||
    (input.photo !== undefined && (!photo || guide || story)) ||
    (story && (!storyFor(story) || guide)) ||
    (guide && !knowledgeTopics.some((k) => k.slug === guide)) ||
    !Array.isArray(items) ||
    items.length !== list.length ||
    items.length > MAX_SELECTION ||
    (list.length && (model || type || category.id !== 'boats')) ||
    (model &&
      (!product ||
        model !== product.id ||
        category.id !== product.category_id ||
        type !== roleOf(product)))
  )
    reject()
  const quantity = input.quantity
  const message = field(input.message, CONTACT_LIMITS.message, false, true)
  const terms = field(input.terms, 3)
  const date = field(input.date, 10)
  const destination = field(input.destination, CONTACT_LIMITS.destination)
  const asks = input.asks
  // Dates are date-only in the buyer's time zone. UTC-12 is the last possible local day.
  const earliest = new Date(now.getTime() - 12 * 3600000).toISOString().slice(0, 10)
  if (
    !validQuantity(quantity) ||
    !Array.isArray(asks) ||
    asks.length > inquiryQuestions.length ||
    !asks.every((k) => typeof k === 'string' && inquiryQuestions.includes(k)) ||
    new Set(asks).size !== asks.length ||
    (!message && ((!model && !list.length) || !asks.length)) ||
    !validDate(date, earliest) ||
    !['', 'EXW', 'FOB', 'CIF'].includes(terms) ||
    (category.id === 'services' && terms)
  )
    reject()
  const lines = (model ? [{ model, quantity }] : list).map((item) => {
    const boat = boatFor(item.model)!
    return {
      ...item,
      title: titleOf(boat, 'en'),
      titleZh: titleOf(boat, 'zh'),
      supplier: origins.get(boat.id) || reject(),
      slug: boat.slug,
      type: roleOf(boat),
    }
  })
  return {
    requestId: input.requestId,
    company,
    email,
    country,
    countryName: new Intl.DisplayNames(['en'], { type: 'region' }).of(country),
    language,
    category: category.id,
    type,
    supplier: product ? origins.get(product.id) || reject() : '',
    guide,
    story,
    model,
    ...(photo ? { photo: photo.id, photoPath: photo.src } : {}),
    productTitle: product ? titleOf(product, 'en') : undefined,
    items: lines,
    quantity: lines.length ? lines.reduce((acc, i) => acc + i.quantity, 0) : quantity,
    unit: { boats: 'vessel', coatings: 'kg', equipment: 'set', services: 'service' }[category.id],
    asks: asks as string[],
    message,
    destination,
    terms,
    date,
    attachments: unpackFiles(input.attachments ?? []),
  }
}
export type Quote = ReturnType<typeof parseQuote>
