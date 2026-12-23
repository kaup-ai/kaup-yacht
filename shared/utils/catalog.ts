import type {
  Certification,
  NumericRange,
  Product,
  ProductFilter,
  ProductSort,
} from '../types/catalog.ts'

// Controls the RFQ supplier name and detail sidebar country only. Product cards omit attribution for all suppliers.
const hiddenProductSuppliers = new Set(['poseidon', 'haifa'])

export function showProductSupplier(product: Pick<Product, 'supplier'>): boolean {
  return !hiddenProductSuppliers.has(product.supplier.supplierSlug)
}

export function buildProductSearchText(product: Product): string {
  return Object.values(product.i18n || {})
    .map((value) => String(value.title || '') + ' ' + String(value.description || ''))
    .join(' ')
    .concat(
      ' ',
      JSON.stringify(product.parameters || {}),
      ' ',
      JSON.stringify(product.supplier?.name || {}),
    )
    .toLowerCase()
}

export function searchScore(product: Product, query = ''): number {
  const needle = query.trim().toLowerCase()
  if (!needle) return 0
  const titles = Object.values(product.i18n || {}).map((value) =>
    String(value.title || '').toLowerCase(),
  )
  const titleScore = titles.some((title) => title === needle)
    ? 100
    : titles.some((title) => title.includes(needle))
      ? 50
      : 0
  return titleScore + (buildProductSearchText(product).includes(needle) ? 10 : 0)
}

function matchesRange(value: unknown, range: NumericRange): boolean {
  if (value == null || value === '') return false
  const numeric = Number(value)
  if (!Number.isFinite(numeric)) return false
  if (range.min !== undefined && range.min !== '' && numeric < Number(range.min)) {
    return false
  }
  if (range.max !== undefined && range.max !== '' && numeric > Number(range.max)) {
    return false
  }
  return true
}

export function filterProducts(products: Product[], filters: ProductFilter = {}): Product[] {
  const query = filters.q?.trim().toLowerCase()
  return products.filter((product) => {
    if (filters.category && product.category_id !== filters.category) return false
    if (filters.subcategory && product.subcategory_id !== filters.subcategory) return false
    if (query && !buildProductSearchText(product).includes(query)) return false
    if (
      filters.cert?.length &&
      !filters.cert.some((type) =>
        (product.certifications || []).some((certification) => certification.type === type),
      )
    ) {
      return false
    }
    return Object.entries(filters.params || {}).every(([key, condition]) => {
      const value = product.parameters?.[key] ?? product.compliance?.[key]
      if (Array.isArray(condition)) {
        return condition.length === 0 || condition.includes(String(value))
      }
      if (condition && typeof condition === 'object') {
        return matchesRange(value, condition)
      }
      return !condition || String(value) === condition
    })
  })
}

function priceFloor(product: Product): number {
  const value = Number(product.trade?.price_min)
  return Number.isFinite(value) && value > 0 ? value : Infinity
}

export function sortProducts(
  products: Product[],
  sort: ProductSort = 'updated',
  query = '',
): Product[] {
  return [...products].sort((left, right) => {
    if (sort === 'price') {
      const leftPrice = priceFloor(left)
      const rightPrice = priceFloor(right)
      if (leftPrice !== rightPrice) return leftPrice - rightPrice
    }
    if (sort === 'relevance') {
      return searchScore(right, query) - searchScore(left, query)
    }
    return Date.parse(right.updated_at) - Date.parse(left.updated_at)
  })
}

export function pageNumber(value: unknown): number {
  const numeric = Number(value)
  return Number.isFinite(numeric) && numeric >= 1 ? Math.floor(numeric) : 1
}

export interface NewCertificateFile {
  name: string
}

export function certificateRecord(
  type: string,
  number: string,
  previousImage?: string,
  newFile?: NewCertificateFile | null,
): Certification {
  return {
    type,
    number,
    image: newFile?.name || previousImage || '',
  }
}

export function validateProduct(product: Partial<Product>): string[] {
  const errors: string[] = []
  for (const lang of ['zh', 'en'] as const) {
    for (const field of ['title', 'description'] as const) {
      const value = product.i18n?.[lang]?.[field]
      if (typeof value !== 'string' || !value.trim()) errors.push(field + '_' + lang)
    }
  }
  if (product.category_id === 'coatings') {
    for (const key of ['afs', 'voc', 'msds', 'un_number', 'hazard_class', 'transport']) {
      const value = product.compliance?.[key]
      if (typeof value !== 'string' || !value.trim()) errors.push(key)
    }
  }
  return errors
}

export function relatedProducts(products: Product[], product: Product, limit = 3): Product[] {
  return products
    .filter((entry) => entry.category_id === product.category_id && entry.id !== product.id)
    .slice(0, limit)
}

export function productPrimaryImage(product: Pick<Product, 'media'>): string {
  return product.media?.[0] || '/images/scenes/hero.webp'
}

export function paginateProducts<T>(items: T[], page: number, size = 6): T[] {
  const totalPages = Math.max(1, Math.ceil(items.length / size))
  const safePage = Math.min(pageNumber(page), totalPages)
  return items.slice((safePage - 1) * size, safePage * size)
}

export function totalPages(count: number, size = 6): number {
  return Math.max(1, Math.ceil(count / size))
}

export interface CatalogQueryState {
  filters: ProductFilter
  sort: ProductSort
  page: number
}

function firstQueryValue(value: unknown): string {
  if (Array.isArray(value)) return value.length ? String(value[0] ?? '') : ''
  return value === null || value === undefined ? '' : String(value)
}

export function parseCatalogQuery(query: Record<string, unknown>): CatalogQueryState {
  const filters: ProductFilter = {
    category: '',
    subcategory: '',
    q: '',
    cert: [],
    params: {},
  }
  let sort: ProductSort = 'updated'
  let page = 1
  for (const [key, raw] of Object.entries(query)) {
    const value = firstQueryValue(raw)
    if (key === 'category') filters.category = value
    else if (key === 'subcategory') filters.subcategory = value
    else if (key === 'q') filters.q = value
    else if (key === 'cert') filters.cert = value.split(',').filter(Boolean)
    else if (key === 'sort') {
      if (value === 'updated' || value === 'relevance' || value === 'price') sort = value
    } else if (key === 'page') {
      page = pageNumber(value)
    } else if (key.startsWith('p_')) {
      const name = key.slice(2)
      if (name && value) {
        filters.params = {
          ...filters.params,
          [name]: value.split(',').filter(Boolean),
        }
      }
    } else if (key.startsWith('min_') || key.startsWith('max_')) {
      const side = key.startsWith('min_') ? 'min' : 'max'
      const name = key.slice(4)
      if (name && value !== '') {
        const current = filters.params?.[name]
        const range = current && !Array.isArray(current) ? current : {}
        filters.params = {
          ...filters.params,
          [name]: { ...range, [side]: value },
        }
      }
    }
  }
  return { filters, sort, page }
}

export function serializeCatalogQuery(state: CatalogQueryState): Record<string, string> {
  const query: Record<string, string> = {}
  const { filters } = state
  if (filters.category) query.category = filters.category
  if (filters.subcategory) query.subcategory = filters.subcategory
  if (filters.q) query.q = filters.q
  if (filters.cert?.length) query.cert = filters.cert.join(',')
  query.sort = state.sort
  query.page = String(pageNumber(state.page))
  for (const [key, condition] of Object.entries(filters.params || {})) {
    if (Array.isArray(condition)) {
      if (condition.length) query['p_' + key] = condition.join(',')
    } else if (condition && typeof condition === 'object') {
      for (const side of ['min', 'max'] as const) {
        const value = condition[side]
        if (value !== undefined && value !== null && value !== '') {
          query[side + '_' + key] = String(value)
        }
      }
    }
  }
  return query
}
