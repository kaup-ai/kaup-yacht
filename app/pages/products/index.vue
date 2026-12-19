<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { products } from '#shared/data/products'
import type { NumericRange, ProductFilter, ProductSort } from '#shared/types/catalog'
import { filterProducts, paginateProducts, sortProducts, totalPages } from '#shared/utils/catalog'

const { t } = useI18n()
const { tr } = useLocalized()
const { filters, sort, page, apply } = useCatalogFilters()

useYachtSeo({
  title: computed(() => t('catalogTitle') + ' | KAUP YACHT'),
  description: computed(() => t('catalogDesc')),
  path: '/products',
  index: false,
})

const pageSize = 6
const certOptions = ['CCS', 'ABS', 'DNV']
const filtersOpen = ref(false)
const searchText = ref(filters.value.q || '')

watch(
  () => filters.value.q,
  (value) => {
    searchText.value = value || ''
  },
)

const selectedCategory = computed(() =>
  categories.find((category) => category.id === filters.value.category),
)
const filtered = computed(() => filterProducts(products, filters.value))
const sorted = computed(() => sortProducts(filtered.value, sort.value, filters.value.q || ''))
const pages = computed(() => totalPages(sorted.value.length, pageSize))
const currentPage = computed(() => Math.min(page.value, pages.value))
const pageItems = computed(() => paginateProducts(sorted.value, currentPage.value, pageSize))

function cloneFilters(): ProductFilter {
  const params: NonNullable<ProductFilter['params']> = {}
  for (const [key, value] of Object.entries(filters.value.params || {})) {
    params[key] = Array.isArray(value) ? [...value] : { ...value }
  }
  return {
    category: filters.value.category || '',
    subcategory: filters.value.subcategory || '',
    q: filters.value.q || '',
    cert: [...(filters.value.cert || [])],
    params,
  }
}

function updateFilters(next: ProductFilter, nextPage = 1) {
  return apply({ filters: next, page: nextPage })
}

function submitSearch() {
  const next = cloneFilters()
  next.q = searchText.value.trim()
  return updateFilters(next)
}

function resetFilters() {
  searchText.value = ''
  return apply({
    filters: { category: '', subcategory: '', q: '', cert: [], params: {} },
    sort: 'updated',
    page: 1,
  })
}

function onCategoryChange(event: Event) {
  const next = cloneFilters()
  next.category = (event.target as HTMLSelectElement).value
  next.subcategory = ''
  next.params = {}
  return updateFilters(next)
}

function onSubcategoryChange(event: Event) {
  const next = cloneFilters()
  next.subcategory = (event.target as HTMLSelectElement).value
  return updateFilters(next)
}

function toggleCert(type: string, checked: boolean) {
  const next = cloneFilters()
  const selected = new Set(next.cert || [])
  if (checked) selected.add(type)
  else selected.delete(type)
  next.cert = [...selected]
  return updateFilters(next)
}

function onCertChange(type: string, event: Event) {
  return toggleCert(type, (event.target as HTMLInputElement).checked)
}

function paramValues(key: string): string[] {
  const value = filters.value.params?.[key]
  return Array.isArray(value) ? value : []
}

function toggleParam(key: string, value: string, checked: boolean) {
  const next = cloneFilters()
  const selected = new Set(paramValues(key))
  if (checked) selected.add(value)
  else selected.delete(value)
  next.params = { ...(next.params || {}), [key]: [...selected] }
  return updateFilters(next)
}

function onParamChange(key: string, value: string, event: Event) {
  return toggleParam(key, value, (event.target as HTMLInputElement).checked)
}

function rangeValue(key: string): NumericRange {
  const value = filters.value.params?.[key]
  return value && !Array.isArray(value) ? value : {}
}

function onRangeChange(key: string, side: 'min' | 'max', event: Event) {
  const next = cloneFilters()
  const current = rangeValue(key)
  next.params = {
    ...(next.params || {}),
    [key]: { ...current, [side]: (event.target as HTMLInputElement).value },
  }
  return updateFilters(next)
}

function onSortChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value as ProductSort
  return apply({ sort: value, page: 1 })
}

async function goToPage(target: number) {
  await apply({ page: Math.max(1, Math.min(target, pages.value)) })
  if (import.meta.client) {
    document.getElementById('catalog-top')?.scrollIntoView({
      block: 'start',
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }
}
</script>

<template>
  <div class="container">
    <div id="catalog-top" class="page-intro">
      <div class="eyebrow">{{ t('marineMarketplace') }}</div>
      <h1>{{ t('catalogTitle') }}</h1>
      <p>{{ t('catalogDesc') }}</p>
    </div>

    <button
      type="button"
      class="button secondary mobile-filter-button"
      :aria-expanded="filtersOpen"
      @click="filtersOpen = !filtersOpen"
    >
      <UIcon name="i-lucide-sliders-horizontal" aria-hidden="true" />
      {{ t('filters') }}
    </button>

    <div class="catalog-layout">
      <aside id="filter-panel" class="filters" :class="{ open: filtersOpen }">
        <div class="filter-top">
          <h3>{{ t('filters') }}</h3>
          <button type="button" class="link-button" @click="resetFilters">
            {{ t('reset') }}
          </button>
        </div>

        <div class="filter-group">
          <h4>{{ t('category') }}</h4>
          <label class="sr-only" for="filter-category">{{ t('category') }}</label>
          <select id="filter-category" :value="filters.category || ''" @change="onCategoryChange">
            <option value="">{{ t('all') }}</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ tr(category.name) }}
            </option>
          </select>
        </div>

        <template v-if="selectedCategory">
          <div class="filter-group">
            <h4>{{ t('subcategory') }}</h4>
            <label class="sr-only" for="filter-subcategory">{{ t('subcategory') }}</label>
            <select
              id="filter-subcategory"
              :value="filters.subcategory || ''"
              @change="onSubcategoryChange"
            >
              <option value="">{{ t('all') }}</option>
              <option
                v-for="subcategory in selectedCategory.subcategories"
                :key="subcategory.id"
                :value="subcategory.id"
              >
                {{ tr(subcategory.name) }}
              </option>
            </select>
          </div>

          <template v-for="field in selectedCategory.fields" :key="field.key">
            <div v-if="field.type === 'enum'" class="filter-group">
              <h4>{{ tr(field.label) }}</h4>
              <label v-for="option in field.options" :key="option.value" class="check">
                <input
                  type="checkbox"
                  :value="option.value"
                  :checked="paramValues(field.key).includes(option.value)"
                  @change="onParamChange(field.key, option.value, $event)"
                />
                {{ tr(option.label) }}
              </label>
            </div>
            <div v-else-if="field.type === 'number'" class="filter-group">
              <h4>{{ tr(field.label) }}</h4>
              <div class="range">
                <input
                  type="number"
                  min="0"
                  :aria-label="tr(field.label) + ' ' + t('min')"
                  :placeholder="t('min')"
                  :value="rangeValue(field.key).min ?? ''"
                  @change="onRangeChange(field.key, 'min', $event)"
                />
                <input
                  type="number"
                  min="0"
                  :aria-label="tr(field.label) + ' ' + t('max')"
                  :placeholder="t('max')"
                  :value="rangeValue(field.key).max ?? ''"
                  @change="onRangeChange(field.key, 'max', $event)"
                />
              </div>
            </div>
          </template>
        </template>

        <div class="filter-group">
          <h4>{{ t('certs') }}</h4>
          <label v-for="type in certOptions" :key="type" class="check">
            <input
              type="checkbox"
              :value="type"
              :checked="(filters.cert || []).includes(type)"
              @change="onCertChange(type, $event)"
            />
            {{ type }}
          </label>
        </div>
      </aside>

      <section>
        <form
          class="header-search catalog-search-form"
          role="search"
          @submit.prevent="submitSearch"
        >
          <label class="sr-only" for="catalog-search">{{ t('catalogSearchLabel') }}</label>
          <input
            id="catalog-search"
            v-model="searchText"
            name="q"
            type="search"
            :placeholder="t('search')"
          />
          <button type="submit">{{ t('searchButton') }}</button>
        </form>

        <div class="catalog-toolbar">
          <span class="count" aria-live="polite">
            <b>{{ sorted.length }}</b> {{ t('results') }}
          </span>
          <label>
            {{ t('sort') }}
            <select :value="sort" @change="onSortChange">
              <option value="updated">{{ t('updated') }}</option>
              <option value="relevance">{{ t('relevance') }}</option>
              <option value="price">{{ t('priceSort') }}</option>
            </select>
          </label>
        </div>

        <div v-if="pageItems.length" class="product-grid">
          <ProductCard v-for="product in pageItems" :key="product.id" :product="product" />
        </div>
        <div v-else class="ia-empty">
          <div class="empty-icon"><UIcon name="i-lucide-search-x" aria-hidden="true" /></div>
          <h2>{{ t('catalogEmptyTitle') }}</h2>
          <p>{{ t('catalogEmptyDesc') }}</p>
          <button type="button" class="button" @click="resetFilters">
            {{ t('catalogResetFilters') }}
          </button>
        </div>

        <nav v-if="sorted.length" class="pagination" aria-label="Pagination">
          <button type="button" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">
            {{ t('previous') }}
          </button>
          <button
            v-for="item in pages"
            :key="item"
            type="button"
            :class="{ active: item === currentPage }"
            :aria-current="item === currentPage ? 'page' : undefined"
            @click="goToPage(item)"
          >
            {{ item }}
          </button>
          <button
            type="button"
            :disabled="currentPage === pages"
            @click="goToPage(currentPage + 1)"
          >
            {{ t('next') }}
          </button>
        </nav>
      </section>
    </div>
  </div>
</template>
