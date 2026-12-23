import assert from 'node:assert/strict'
import test from 'node:test'
import type { Product } from '../shared/types/catalog.ts'
import { products } from '../shared/data/products.ts'
import {
  certificateRecord,
  filterProducts,
  pageNumber,
  paginateProducts,
  parseCatalogQuery,
  productPrimaryImage,
  relatedProducts,
  searchScore,
  serializeCatalogQuery,
  showProductSupplier,
  sortProducts,
  totalPages,
  validateProduct,
} from '../shared/utils/catalog.ts'

function makeProduct(overrides: Partial<Product> & Pick<Product, 'id'>): Product {
  return {
    id: overrides.id,
    slug: overrides.id,
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: { title: '测试产品', description: '描述' },
      en: { title: 'Test product', description: 'Description' },
    },
    media: ['/images/products/p05.webp'],
    parameters: {},
    certifications: [],
    compliance: {},
    supplier: {
      id: 's1',
      supplierSlug: 'hailan-boat',
      name: { zh: '测试供应商', en: 'Test supplier' },
      country: 'China',
      verified: true,
      products_count: 1,
    },
    updated_at: '2026-10-01T00:00:00Z',
    status: 'published',
    ...overrides,
  }
}

test('supplier attribution on products is controlled by supplier slug, independent of language and country', () => {
  const sample = makeProduct({ id: 'future-model' })
  for (const supplierSlug of ['poseidon', 'haifa', 'gospel']) {
    assert.equal(showProductSupplier({ supplier: { ...sample.supplier, supplierSlug } }), false)
  }
  assert.equal(showProductSupplier(sample), true)
  for (const item of products) {
    const hidden = ['poseidon', 'haifa', 'gospel'].includes(item.supplier.id)
    assert.equal(showProductSupplier(item), !hidden, item.id)
  }
})

const trade = {
  moq: 1,
  unit: 'set',
  lead_time: 10,
  incoterms: ['FOB'],
  price_min: 10,
  price_max: 20,
  currency: 'USD',
}

const items: Product[] = [
  makeProduct({
    id: 'a',
    parameters: { material: 'FRP', length: 12 },
    certifications: [{ type: 'CCS', number: 'DEMO-1' }],
    i18n: {
      zh: { title: '游艇', description: '船艇' },
      en: { title: 'Yacht', description: 'Boat' },
    },
    trade,
    updated_at: '2026-10-01T00:00:00Z',
  }),
  makeProduct({
    id: 'b',
    parameters: { material: 'Aluminum', length: 20 },
    certifications: [{ type: 'DNV', number: 'DEMO-2' }],
    i18n: {
      zh: { title: '工作艇', description: '铝合金船' },
      en: { title: 'Workboat', description: 'Aluminum vessel' },
    },
    trade: { ...trade, price_min: 20, price_max: 30 },
    updated_at: '2026-10-02T00:00:00Z',
  }),
]

test('filters combine category, parameter, certification and query with AND', () => {
  const result = filterProducts(items, {
    category: 'boats',
    q: 'yacht',
    cert: ['CCS'],
    params: { material: ['FRP'] },
  })
  assert.deepEqual(
    result.map((entry) => entry.id),
    ['a'],
  )
})

test('multi-select OR within a field and inclusive numeric ranges', () => {
  const result = filterProducts(items, {
    params: { material: ['FRP', 'Aluminum'], length: { min: 12, max: 20 } },
  })
  assert.equal(result.length, 2)
  assert.equal(filterProducts(items, { params: { length: { min: 25, max: 12 } } }).length, 0)
  assert.equal(filterProducts(items, { category: 'unknown' }).length, 0)
})

test('empty filters preserve all products and technical keywords find parameters', () => {
  assert.deepEqual(filterProducts(items, {}), items)
  assert.equal(filterProducts(items, { q: 'Aluminum' }).length, 1)
})

test('search relevance prioritizes title matches over description-only matches', () => {
  const titleMatch = makeProduct({
    id: 'title',
    i18n: {
      zh: { title: '游艇', description: '船艇' },
      en: { title: 'Yacht', description: 'Boat' },
    },
  })
  const descriptionMatch = makeProduct({
    id: 'description',
    i18n: {
      zh: { title: '海洋平台', description: '游艇设备' },
      en: { title: 'Marine platform', description: 'Yacht equipment' },
    },
  })
  assert.ok(searchScore(titleMatch, 'yacht') > searchScore(descriptionMatch, 'yacht'))
})

test('sorting supports price, updated date and relevance without mutating input', () => {
  const snapshot = JSON.stringify(items)
  assert.equal(sortProducts(items, 'price')[0]?.id, 'a')
  assert.equal(sortProducts(items, 'updated')[0]?.id, 'b')
  assert.equal(sortProducts(items, 'relevance', 'yacht')[0]?.id, 'a')
  assert.equal(JSON.stringify(items), snapshot)
})

test('quote-only products sort after priced products', () => {
  const quoteOnly = makeProduct({
    id: 'quote',
    trade: undefined,
    updated_at: '2026-10-03T00:00:00Z',
  })
  assert.deepEqual(
    sortProducts([quoteOnly, ...items], 'price').map((entry) => entry.id),
    ['a', 'b', 'quote'],
  )
})

test('coatings compliance requires all six compliance fields', () => {
  const errors = validateProduct({
    category_id: 'coatings',
    i18n: {
      zh: { title: 'x', description: 'x' },
      en: { title: 'x', description: 'x' },
    },
    compliance: {},
  })
  for (const key of ['afs', 'voc', 'msds', 'un_number', 'hazard_class', 'transport']) {
    assert.ok(errors.includes(key), key)
  }
  const complete = products.find((entry) => entry.id === 'p09')
  assert.ok(complete)
  assert.deepEqual(validateProduct(complete), [])
  const incomplete = products.find((entry) => entry.id === 'p12')
  assert.ok(incomplete)
  assert.ok(validateProduct(incomplete).includes('msds'))
})

test('page numbers normalize to finite positive integers', () => {
  assert.equal(pageNumber('1.5'), 1)
  assert.equal(pageNumber('Infinity'), 1)
  assert.equal(pageNumber('-1'), 1)
  assert.equal(pageNumber(3), 3)
})

test('certificate records keep saved filenames unless a replacement is selected', () => {
  assert.deepEqual(certificateRecord('CCS', '123', 'saved.png', null), {
    type: 'CCS',
    number: '123',
    image: 'saved.png',
  })
  assert.equal(certificateRecord('ABS', '456', 'old.png', { name: 'new.png' }).image, 'new.png')
})

test('related products return other products in the same category', () => {
  const current = products.find((entry) => entry.id === 'ow-s60')
  assert.ok(current)
  const related = relatedProducts(products, current, 3)
  assert.equal(related.length, 3)
  assert.ok(
    related.every((entry) => entry.category_id === current.category_id && entry.id !== current.id),
  )
})

test('pagination helpers clamp pages and return a slice', () => {
  assert.equal(totalPages(7, 6), 2)
  assert.equal(totalPages(0, 6), 1)
  assert.deepEqual(paginateProducts([1, 2, 3, 4, 5, 6, 7], 2, 6), [7])
  assert.deepEqual(paginateProducts([1, 2, 3, 4, 5, 6, 7], 99, 6), [7])
})

test('product primary image falls back safely when no media exists', () => {
  assert.equal(
    productPrimaryImage({ media: ['/images/products/p05.webp'] }),
    '/images/products/p05.webp',
  )
  assert.equal(productPrimaryImage({ media: [] }), '/images/scenes/hero.webp')
})

test('catalog query parsing and serialization round-trip URL filter state', () => {
  const state = parseCatalogQuery({
    category: 'boats',
    subcategory: 'yacht',
    q: 's60',
    cert: 'CCS,DNV',
    sort: 'price',
    page: '2',
    p_material: 'FRP',
    min_length: '5',
    max_length: '20',
  })
  assert.equal(state.filters.category, 'boats')
  assert.equal(state.filters.subcategory, 'yacht')
  assert.equal(state.filters.q, 's60')
  assert.deepEqual(state.filters.cert, ['CCS', 'DNV'])
  assert.deepEqual(state.filters.params, {
    material: ['FRP'],
    length: { min: '5', max: '20' },
  })
  assert.equal(state.sort, 'price')
  assert.equal(state.page, 2)

  const serialized = serializeCatalogQuery(state)
  assert.deepEqual(parseCatalogQuery(serialized), state)
})
