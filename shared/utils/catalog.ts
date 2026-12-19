import type {
  Certification,
  NumericRange,
  Product,
  ProductFilter,
  ProductSort,
} from '../types/catalog.ts'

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
