import assert from 'node:assert/strict'
import test from 'node:test'
import { categories } from '../shared/data/taxonomy.ts'
import { products } from '../shared/data/products.ts'
import { suppliers } from '../shared/data/suppliers.ts'
import { knowledgeTopics } from '../shared/data/knowledge.ts'
import { applications, exhibitions, news } from '../shared/data/editorial.ts'
import type { LocalizedText, Product } from '../shared/types/catalog.ts'

function assertLocalized(value: LocalizedText | null | undefined, label: string) {
  assert.ok(value, label)
  assert.ok(value.zh.trim().length > 0, label + ' zh')
  assert.ok(value.en.trim().length > 0, label + ' en')
}

function assertProductText(
  value: { title: string; description: string } | undefined,
  label: string,
) {
  assert.ok(value, label)
  assert.ok(value.title.trim().length > 0, label + '.title')
  assert.ok(value.description.trim().length > 0, label + '.description')
}

test('taxonomy contains four bilingual categories with sixteen subcategories and seventeen fields', () => {
  assert.equal(categories.length, 4)
  assert.deepEqual(
    categories.map((category) => category.id),
    ['boats', 'equipment', 'coatings', 'services'],
  )
  assert.equal(new Set(categories.map((category) => category.slug)).size, 4)
  assert.equal(
    categories.reduce((sum, category) => sum + category.subcategories.length, 0),
    16,
  )
  assert.equal(
    categories.reduce((sum, category) => sum + category.fields.length, 0),
    17,
  )
  for (const category of categories) {
    assertLocalized(category.name, category.id + '.name')
    assertLocalized(category.description, category.id + '.description')
    assertLocalized(category.summary, category.id + '.summary')
    assertLocalized(category.introduction, category.id + '.introduction')
    assert.ok(category.subcategories.length >= 3, category.id)
    assert.ok(category.fields.length >= 3, category.id)
    assert.ok(category.selectionNotes.length >= 3, category.id)
    assert.ok(category.faq.length >= 3, category.id)
    for (const subcategory of category.subcategories) {
      assertLocalized(subcategory.name, category.id + '/' + subcategory.id)
    }
    for (const field of category.fields) {
      assertLocalized(field.label, category.id + '/' + field.key)
      for (const option of field.options) {
        assertLocalized(option.label, category.id + '/' + field.key + '/' + option.value)
      }
    }
  }
})

test('catalogue contains 55 unique products with valid taxonomy references', () => {
  assert.equal(products.length, 55)
  assert.equal(new Set(products.map((product) => product.id)).size, 55)
  assert.equal(new Set(products.map((product) => product.slug)).size, 55)
  const categoryMap = new Map(categories.map((category) => [category.id, category]))
  const supplierSlugs = new Set(suppliers.map((supplier) => supplier.slug))
  const distribution: Record<string, number> = {}
  for (const product of products) {
    assert.equal(product.slug, product.id)
    assert.ok(product.media.length >= 1, product.id)
    assert.ok(
      product.media.every((media) => media.startsWith('/images/')),
      product.id,
    )
    assertProductText(product.i18n.zh, product.id + '.zh')
    assertProductText(product.i18n.en, product.id + '.en')
    assert.ok(product.updated_at, product.id)
    assert.equal(product.status, 'published', product.id)
    const category = categoryMap.get(product.category_id)
    assert.ok(category, product.category_id)
    assert.ok(
      category.subcategories.some((subcategory) => subcategory.id === product.subcategory_id),
      product.id + ':' + product.subcategory_id,
    )
    assert.equal(product.supplier.supplierSlug, product.supplier.supplierSlug.toLowerCase())
    assert.ok(supplierSlugs.has(product.supplier.supplierSlug), product.id)
    distribution[product.category_id] = (distribution[product.category_id] ?? 0) + 1
  }
  assert.deepEqual(distribution, {
    boats: 43,
    equipment: 4,
    coatings: 4,
    services: 4,
  })
})

test('non-boat demo listings keep trade data and certifications while coatings keep compliance', () => {
  const nonBoats = products.filter((product) => product.category_id !== 'boats')
  assert.equal(nonBoats.length, 12)
  for (const product of nonBoats) {
    assert.ok(product.trade, product.id)
    assert.ok(product.trade.moq > 0, product.id)
    assert.ok(product.trade.price_min > 0, product.id)
    assert.ok(product.trade.price_max >= product.trade.price_min, product.id)
    assert.ok(product.trade.incoterms.length > 0, product.id)
    assert.ok(product.certifications.length > 0, product.id)
    assert.ok(
      product.certifications.every((cert) => cert.number.startsWith('DEMO-')),
      product.id,
    )
  }
  const completeCoating = products.find((product) => product.id === 'p09')
  assert.ok(completeCoating)
  assert.equal(completeCoating.compliance.msds, '/files/msds-sample.txt')
  assert.ok(completeCoating.compliance.un_number)
  const incompleteCoating = products.find((product) => product.id === 'p12')
  assert.ok(incompleteCoating)
  assert.equal(incompleteCoating.compliance.msds, undefined)
  assert.equal(incompleteCoating.compliance.un_number, undefined)
})

const galleryCounts: Record<string, number> = {
  'xigang-115': 7,
  'grandsea-hd-f40b': 2,
  'grandsea-hd-2400': 2,
  'grandsea-hd-190a': 2,
  'grandsea-al-1500w': 2,
  'grandsea-hd-p2230': 2,
  'grandsea-al-1800w': 2,
  'grandsea-hd-p1600': 2,
  'grandsea-hd-p2600': 2,
  'grandsea-hd-f57': 2,
  'grandsea-hd-f77': 2,
  'grandsea-al-127p': 2,
  'grandsea-al-210p': 2,
  'grandsea-hd-280p': 2,
  'ow-s60': 54,
  'ow-s90': 35,
  'ow-x62': 16,
  'ow-53': 16,
  'haifa-qw320': 6,
  'haifa-qw620': 18,
  'haifa-w230': 3,
  'haifa-w300': 3,
  'haifa-w340a': 3,
  'haifa-w370': 3,
  'haifa-w420b': 3,
  'haifa-w420e-io': 3,
  'haifa-w420e-ob': 3,
  'haifa-w450d': 3,
  'haifa-dz1600-45': 3,
  'haifa-dz1600-405': 3,
  'haifa-dz2100': 3,
  'haifa-dz2400': 3,
  'poseidon-fishing': 5,
  'poseidon-pontoon': 4,
  'poseidon-house': 4,
  'poseidon-passenger': 4,
  'poseidon-fire-rescue': 2,
  'poseidon-border-patrol': 4,
  'poseidon-maritime-enforcement': 2,
  'poseidon-customs': 4,
  'poseidon-fisheries': 2,
  'poseidon-landing-craft': 2,
  'poseidon-wind-om': 2,
}

test('all 43 boats remain quote-only and preserve missing source values', () => {
  const boats = products.filter((product) => product.category_id === 'boats')
  assert.equal(boats.length, 43)
  for (const product of boats) {
    assert.equal(product.trade, undefined, product.id)
    assert.deepEqual(product.certifications, [], product.id)
    assert.equal(product.supplier.verified, null, product.id)
    assert.ok(Array.isArray(product.parameters.specs), product.id)
    assert.ok((product.parameters.specs?.length ?? 0) >= 2, product.id)
    assert.ok(
      product.media.every((media) => media.startsWith('/images/yachts/')),
      product.id,
    )
  }
  const byId = new Map(boats.map((product) => [product.id, product]))
  assert.equal(byId.get('ow-53')?.parameters.speed, null)
  assert.equal(byId.get('haifa-dz1600-45')?.parameters.power, null)
  assert.equal(byId.get('poseidon-customs')?.parameters.length, null)
})

test('every boat gallery preserves the complete unique brochure image set', () => {
  const boats = products.filter((product) => product.category_id === 'boats')
  for (const product of boats) {
    const expectedCount = galleryCounts[product.id]
    assert.ok(expectedCount, product.id)
    assert.equal(product.media.length, expectedCount, product.id)
    assert.equal(new Set(product.media).size, expectedCount, product.id)
  }
})

test('brochure source copy and Poseidon facts remain traceable', () => {
  const byId = new Map(products.map((product) => [product.id, product]))
  const s60 = byId.get('ow-s60')
  assert.ok(s60)
  const s60En = s60.i18n.en.description
  const s60Zh = s60.i18n.zh.description
  assert.equal(s60En.split('\n\n').length, 5)
  assert.ok(s60En.includes('Crafted to perfection'))
  assert.ok(s60En.includes('unrivaled comfort and sophistication'))
  assert.ok(s60Zh.includes('动力双体游艇'))
  assert.ok(s60Zh.includes('主卧舱'))
  assert.ok(s60Zh.includes('沙龙区'))

  const x62 = byId.get('ow-x62')
  assert.ok(x62)
  assert.ok(x62.i18n.en.description.includes('nothing short of extraordinary'))
  assert.ok(x62.i18n.zh.description.includes('非同凡响'))

  const ow53 = byId.get('ow-53')
  assert.ok(ow53)
  assert.ok(ow53.i18n.en.description.includes('ensures an unforgettable experience'))
  assert.ok(ow53.i18n.zh.description.includes('尽兴而归'))
  assert.ok(ow53.i18n.zh.description.includes('单台功率 440 马力'))

  const fishingBoats = products.filter(
    (entry) => entry.supplier.id === 'haifa' && entry.subcategory_id === 'fishing',
  )
  assert.equal(fishingBoats.length, 12)
  for (const product of fishingBoats) {
    assert.ok(product.i18n.en.description.includes('All-Round Pioneer'), product.id)
    assert.ok(product.i18n.zh.description.includes('近海作业的全能先锋'), product.id)
  }

  const customs = byId.get('poseidon-customs')
  assert.ok(customs)
  assert.ok(customs.i18n.zh.description.includes('不使用演示值'))

  const poseidonBoats = products.filter((entry) => entry.supplier.id === 'poseidon')
  assert.equal(poseidonBoats.length, 11)
  assert.equal(poseidonBoats[0]?.supplier.products_count, 11)
  for (const product of poseidonBoats) {
    assert.equal(product.parameters.material, 'Aluminum', product.id)
    assert.equal(product.parameters.power, null, product.id)
    assert.equal(product.trade, undefined, product.id)
  }
  assert.equal(byId.get('poseidon-border-patrol')?.parameters.speed, 60)
})

test('withdrawn Gospel products and supplier stay out of the published catalogue', () => {
  assert.doesNotMatch(JSON.stringify([products, suppliers]), /gospel/i)
})

test('supplier directory keeps brochure brands factual and demo suppliers labelled', () => {
  assert.equal(suppliers.length, 9)
  assert.equal(new Set(suppliers.map((supplier) => supplier.slug)).size, 9)
  assert.equal(new Set(suppliers.map((supplier) => supplier.sourceId)).size, 9)
  const brochure = suppliers.filter((supplier) => supplier.source === 'brochure')
  const demo = suppliers.filter((supplier) => supplier.source === 'demo')
  assert.equal(brochure.length, 5)
  assert.equal(demo.length, 4)
  for (const supplier of brochure) {
    assert.equal(supplier.verified, null, supplier.slug)
    assert.equal(supplier.demo, false, supplier.slug)
    assert.deepEqual(supplier.primaryCategories, ['boats'], supplier.slug)
    assert.ok(supplier.image.startsWith('/images/'), supplier.slug)
    assertLocalized(supplier.name, supplier.slug)
    assertLocalized(supplier.description, supplier.slug)
  }
  for (const supplier of demo) {
    assert.equal(supplier.verified, true, supplier.slug)
    assert.equal(supplier.demo, true, supplier.slug)
    assert.equal(supplier.primaryCategories.length, 3, supplier.slug)
    assert.ok(supplier.image.startsWith('/images/products/'), supplier.slug)
  }
  for (const product of products) {
    const supplier = suppliers.find((entry) => entry.slug === product.supplier.supplierSlug)
    assert.ok(supplier, product.id)
    assert.equal(supplier.sourceId, product.supplier.id, product.id)
    assert.ok(supplier.primaryCategories.includes(product.category_id), product.id)
  }
})

test('knowledge topics, editorial entries and applications have expected counts and metadata', () => {
  assert.equal(knowledgeTopics.length, 18)
  assert.deepEqual(
    knowledgeTopics.map((topic) => topic.order),
    Array.from({ length: knowledgeTopics.length }, (_, n) => n + 1),
  )
  const categoryIds = new Set(categories.map((category) => category.id))
  const topicSlugs = new Set(knowledgeTopics.map((topic) => topic.slug))
  assert.equal(topicSlugs.size, knowledgeTopics.length)
  for (const topic of knowledgeTopics) {
    assertLocalized(topic.title, topic.slug + '.title')
    assertLocalized(topic.description, topic.slug + '.description')
    assert.ok(categoryIds.has(topic.categorySlug), topic.slug)
  }
  assert.ok(knowledgeTopics.some((topic) => topic.categorySlug === 'boats'))
  assert.ok(knowledgeTopics.some((topic) => topic.categorySlug === 'equipment'))
  assert.ok(knowledgeTopics.some((topic) => topic.categorySlug === 'coatings'))
  assert.ok(knowledgeTopics.some((topic) => topic.categorySlug === 'services'))

  assert.equal(news.length, 4)
  assert.equal(exhibitions.length, 4)
  for (const entry of [...news, ...exhibitions]) {
    assert.ok(entry.sourceName && entry.source.startsWith('https://'), entry.slug)
    assertLocalized(entry.request, entry.slug)
    assertLocalized(entry.title, entry.slug + '.title')
    assertLocalized(entry.summary, entry.slug + '.summary')
    assert.ok(entry.image.startsWith('/images/'), entry.slug)
  }
  assert.equal(applications.length, 6)
  for (const application of applications) {
    assert.ok(application.icon.startsWith('i-lucide-'), application.slug)
    assert.ok(application.image.startsWith('/images/'), application.slug)
    assertLocalized(application.name, application.slug + '.name')
    assertLocalized(application.description, application.slug + '.description')
  }
})

export type { Product }

test('Oceanwalker S90 matches the brochure specifications and gallery', () => {
  const s90 = products.find((p) => p.id === 'ow-s90')
  assert.ok(s90)
  assert.equal(s90.supplier.supplierSlug, 'oceanwalker')
  assert.equal(s90.parameters.length, 28)
  assert.equal(s90.parameters.speed, 20)
  assert.equal(s90.parameters.power, 'hybrid')
  assert.equal(s90.parameters.material, 'FRP')
  assert.equal(s90.parameters.specs?.find((s) => s.key.en === 'Beam')?.value, '11.6 m')
  assert.equal(s90.parameters.specs?.find((s) => s.key.en === 'Draft')?.value, '1.24 m')
  assert.match(s90.i18n.zh.title, /S90 混合动力双体游艇/)
  assert.match(s90.i18n.en.title, /S90 Hybrid Power Catamaran/)
  assert.deepEqual(
    s90.media,
    Array.from(
      { length: 35 },
      (_, i) => '/images/yachts/ow-s90-' + String(i + 1).padStart(2, '0') + '.webp',
    ),
  )
})

test('paused Qingwei models stay out of listings and supplier descriptions', () => {
  assert.doesNotMatch(JSON.stringify([products, suppliers]), /qw(?:520|720|1400)\b/i)
})

test('Haifa motorboats remain quote-only, with separate galleries and model-specific data', () => {
  const haifa = products.filter((p) => p.supplier.id === 'haifa')
  assert.equal(haifa.length, 14)
  assert.ok(haifa.every((p) => p.supplier.products_count === haifa.length))
  for (const [model, length, speed] of [
    ['qw320', 3.2, 55],
    ['qw620', 6.2, null],
  ] as const) {
    const item = haifa.find((p) => p.id === 'haifa-' + model)
    assert.ok(item)
    assert.equal(item.subcategory_id, 'motorboat')
    assert.equal(item.parameters.boat_type, 'motorboat')
    assert.equal(item.trade, undefined)
    assert.doesNotMatch(JSON.stringify(item), /[$¥￥€]|万元|元\/|售价|折扣|\b(?:RMB|CNY|USD)\b/i)
    assert.ok(item.media.every((src) => src.startsWith('/images/yachts/haifa-' + model + '-')))
    assert.equal(item.parameters.length, length)
    assert.equal(item.parameters.speed, speed)
    assert.equal(item.parameters.power, null)
    assert.equal(item.parameters.material, null)
  }
})

test('Grandsea and Xigang listings preserve brochure identity, galleries and units', () => {
  for (const [slug, count] of [
    ['grandsea', 13],
    ['xigang', 1],
  ] as const) {
    const supplier = suppliers.find((s) => s.slug === slug)
    assert.ok(supplier)
    const boats = products.filter((p) => p.supplier.supplierSlug === slug)
    assert.equal(boats.length, count)
    for (const boat of boats) {
      assert.deepEqual(boat.supplier.name, supplier.name)
      assert.equal(boat.supplier.products_count, count)
      assert.equal(boat.parameters.boat_type, boat.subcategory_id)
      assert.ok(boat.media.every((url) => url.startsWith('/images/yachts/' + boat.id + '-')))
      assert.doesNotMatch(JSON.stringify(boat), /[$¥￥€]|万元|售价|折扣|\b(?:RMB|CNY|USD)\b/i)
      for (const locale of ['zh', 'en'] as const) {
        assert.ok(boat.i18n[locale].title.toLowerCase().includes(boat.id.slice(slug.length + 1)))
      }
    }
  }
  const byId = new Map(products.map((item) => [item.id, item.parameters]))
  assert.equal(byId.get('grandsea-hd-2400')?.material, 'Steel')
  assert.equal(
    byId
      .get('grandsea-hd-190a')
      ?.specs?.find((s) => typeof s.key !== 'string' && s.key.en === 'Recommended power')?.value,
    '2 × 736 kW',
  )
  assert.equal(byId.get('xigang-115')?.length, 35.37)
  assert.equal(byId.get('xigang-115')?.material, null)
})
