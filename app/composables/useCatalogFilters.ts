import type { ProductFilter, ProductSort } from '#shared/types/catalog'
import { parseCatalogQuery, serializeCatalogQuery } from '#shared/utils/catalog'

export function useCatalogFilters() {
  const route = useRoute()
  const localePath = useLocalePath()
  const state = computed(() => parseCatalogQuery(route.query as Record<string, unknown>))
  const filters = computed(() => state.value.filters)
  const sort = computed(() => state.value.sort)
  const page = computed(() => state.value.page)

  async function apply(next: Partial<{ filters: ProductFilter; sort: ProductSort; page: number }>) {
    const merged = {
      filters: next.filters ?? filters.value,
      sort: next.sort ?? sort.value,
      page: next.page ?? page.value,
    }
    const query = serializeCatalogQuery(merged)
    await navigateTo({ path: localePath('/products'), query }, { replace: true })
  }

  return { filters, sort, page, apply }
}
