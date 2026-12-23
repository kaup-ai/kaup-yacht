<script setup lang="ts">
import { countryKey } from '~/utils/accountOptions'
import type { Product } from '#shared/types/catalog'
import { categories } from '#shared/data/taxonomy'
import { productPrimaryImage, showProductSupplier } from '#shared/utils/catalog'

const props = defineProps<{ product: Product }>()
const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()

const category = computed(() => categories.find((entry) => entry.id === props.product.category_id))
const title = computed(() =>
  tr({ zh: props.product.i18n.zh.title, en: props.product.i18n.en.title }),
)
const image = computed(() => productPrimaryImage(props.product))
const priceText = computed(() => {
  const trade = props.product.trade
  const min = Number(trade?.price_min)
  const max = Number(trade?.price_max)
  if (!Number.isFinite(min) || min <= 0) return null
  const upper = Number.isFinite(max) ? max : min
  return '$' + min.toLocaleString('en-US') + ' – $' + upper.toLocaleString('en-US')
})
const tradeSummary = computed(() => {
  const trade = props.product.trade
  if (trade && trade.moq != null && trade.unit) {
    const unit = ['set', 'kg', 'service'].includes(trade.unit)
      ? t('unit_' + trade.unit)
      : trade.unit
    return t('moq') + ' ' + trade.moq + ' ' + unit
  }
  return t('quoteConfirm')
})
</script>

<template>
  <article class="product-card">
    <NuxtLink class="card-image" :to="localePath('/products/' + product.slug)">
      <img :src="image" :alt="title" loading="lazy" decoding="async" />
      <span class="image-label">{{ category ? tr(category.name) : '' }}</span>
    </NuxtLink>
    <div class="card-content">
      <div v-if="product.certifications.length" class="card-cert">
        <span
          v-for="cert in product.certifications"
          :key="cert.type + '-' + cert.number"
          class="badge"
        >
          {{ cert.type }}
        </span>
      </div>
      <NuxtLink class="card-title" :to="localePath('/products/' + product.slug)">
        {{ title }}
      </NuxtLink>
      <div v-if="showProductSupplier(product)" class="card-supplier">
        <span v-if="product.supplier.country"
          >{{ t(countryKey(product.supplier.country)) }} ·
        </span>
        {{ tr(product.supplier.name) }}
      </div>
      <div class="card-price" :class="{ quote: !priceText }">
        {{ priceText || t('priceOnRequest') }}
      </div>
      <div class="card-bottom">
        <span>{{ tradeSummary }}</span>
        <NuxtLink
          :to="{ path: localePath('/rfq'), query: { product: product.id } }"
          :aria-label="t('rfq')"
        >
          <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>
