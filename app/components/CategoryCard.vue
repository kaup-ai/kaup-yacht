<script setup lang="ts">
import { mediaSize } from '~/utils/mediaSize'
import type { Category } from '#shared/types/catalog'

defineProps<{ category: Category }>()
const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
</script>

<template>
  <NuxtLink class="ia-category-card" :to="localePath('/categories/' + category.slug)">
    <span class="ia-category-number">{{ category.number }}</span>
    <img
      v-bind="mediaSize(category.image)"
      :src="category.image"
      :alt="tr(category.name)"
      loading="lazy"
      decoding="async"
    />
    <h3>{{ tr(category.name) }}</h3>
    <p>{{ tr(category.description) }}</p>
    <span class="ia-card-link">{{ t('viewDetails') }}</span>
  </NuxtLink>
</template>
