<script setup lang="ts">
import { countryKey } from '~/utils/accountOptions'
import type { Supplier } from '#shared/types/catalog'
import { categories } from '#shared/data/taxonomy'

const props = defineProps<{ supplier: Supplier }>()
const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()

const categoryNames = computed(() =>
  props.supplier.primaryCategories
    .map((id) => categories.find((category) => category.id === id))
    .filter((category): category is NonNullable<typeof category> => Boolean(category))
    .map((category) => tr(category.name))
    .join(' · '),
)
</script>

<template>
  <article class="ia-card supplier-card">
    <NuxtLink class="ia-card-media" :to="localePath('/suppliers/' + supplier.slug)">
      <img :src="supplier.image" :alt="tr(supplier.name)" loading="lazy" decoding="async" />
      <DemoBadge v-if="supplier.demo" :label="t('supplierDemoProfile')" />
      <DemoBadge v-else :label="t('supplierBrochureSource')" tone="brochure" />
    </NuxtLink>
    <div class="ia-card-body">
      <div class="ia-badge-row">
        <span v-if="supplier.demo" class="badge badge-demo">{{ t('supplierVerifiedDemo') }}</span>
        <span v-else class="badge badge-brochure">{{ t('supplierPendingConfirmation') }}</span>
      </div>
      <h3>
        <NuxtLink :to="localePath('/suppliers/' + supplier.slug)">
          {{ tr(supplier.name) }}
        </NuxtLink>
      </h3>
      <p v-if="supplier.description">{{ tr(supplier.description) }}</p>
      <div class="ia-card-meta">
        <span>{{ categoryNames }}</span>
        <span v-if="supplier.country">{{ t(countryKey(supplier.country)) }}</span>
      </div>
      <NuxtLink class="ia-card-link" :to="localePath('/suppliers/' + supplier.slug)">
        {{ t('viewDetails') }}
      </NuxtLink>
    </div>
  </article>
</template>
