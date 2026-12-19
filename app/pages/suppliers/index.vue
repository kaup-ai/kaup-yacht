<script setup lang="ts">
import { suppliers } from '#shared/data/suppliers'
import { categories } from '#shared/data/taxonomy'

const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()

const query = ref('')
const categoryFilter = ref('')

useYachtSeo({
  title: computed(() => t('supplierDirectoryTitle') + ' | KAUP YACHT'),
  description: computed(() => t('supplierDirectoryDesc')),
  path: '/suppliers',
  index: false,
})

function supplierText(supplier: (typeof suppliers)[number]) {
  return [
    supplier.name.zh,
    supplier.name.en,
    supplier.description?.zh || '',
    supplier.description?.en || '',
    supplier.businessType?.zh || '',
    supplier.businessType?.en || '',
    ...supplier.processes.flatMap((entry) => [entry.zh, entry.en]),
    ...supplier.inspection.flatMap((entry) => [entry.zh, entry.en]),
    ...supplier.markets.flatMap((entry) => [entry.zh, entry.en]),
    ...supplier.qualitySystems,
  ]
    .join(' ')
    .toLowerCase()
}

const filtered = computed(() => {
  const needle = query.value.trim().toLowerCase()
  return suppliers.filter((supplier) => {
    if (
      categoryFilter.value &&
      !supplier.primaryCategories.includes(categoryFilter.value as never)
    ) {
      return false
    }
    return !needle || supplierText(supplier).includes(needle)
  })
})

function resetFilters() {
  query.value = ''
  categoryFilter.value = ''
}
</script>

<template>
  <div>
    <section class="ia-page-head">
      <div class="container">
        <div>
          <div class="eyebrow">SUPPLIER NETWORK</div>
          <h1>{{ t('supplierDirectoryTitle') }}</h1>
          <p>{{ t('supplierDirectoryDesc') }}</p>
        </div>
        <div class="ia-head-actions">
          <NuxtLink class="button secondary" :to="localePath('/rfq')">
            {{ t('generalRfq') }} →
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="ia-section container">
      <div class="ia-filter-bar">
        <div class="field">
          <label for="supplier-search">{{ t('search') }}</label>
          <input
            id="supplier-search"
            v-model="query"
            type="search"
            :placeholder="t('supplierSearchPlaceholder')"
          />
        </div>
        <div class="field">
          <label for="supplier-category">{{ t('supplierFilterCategory') }}</label>
          <select id="supplier-category" v-model="categoryFilter">
            <option value="">{{ t('supplierAllCategories') }}</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ tr(category.name) }}
            </option>
          </select>
        </div>
        <button type="button" class="button secondary" @click="resetFilters">
          {{ t('reset') }}
        </button>
      </div>

      <div v-if="filtered.length" class="ia-grid ia-grid-3" style="margin-top: 24px">
        <SupplierCard v-for="supplier in filtered" :key="supplier.slug" :supplier="supplier" />
      </div>
      <div v-else class="ia-empty" style="margin-top: 24px">
        <div class="empty-icon"><UIcon name="i-lucide-building-2" aria-hidden="true" /></div>
        <h2>{{ t('supplierNoResults') }}</h2>
        <p>{{ t('supplierNoResultsDesc') }}</p>
        <button type="button" class="button" @click="resetFilters">
          {{ t('reset') }}
        </button>
      </div>

      <div class="ia-callout" style="margin-top: 26px">
        {{ t('supplierSourceNote') }}
      </div>
    </section>
  </div>
</template>
