<script setup lang="ts">
import type { KnowledgeTopic } from '#shared/types/catalog'
import { categories } from '#shared/data/taxonomy'

const props = defineProps<{ topic: KnowledgeTopic }>()
const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const categoryName = computed(() => {
  const category = categories.find((entry) => entry.id === props.topic.categorySlug)
  return category ? tr(category.name) : props.topic.categorySlug
})
</script>

<template>
  <article class="ia-card knowledge-card">
    <div class="ia-card-body">
      <div class="ia-card-meta">
        <span>{{ String(topic.order).padStart(2, '0') }}</span>
        <span>{{ categoryName }}</span>
      </div>
      <h3>
        <NuxtLink :to="localePath('/knowledge/' + topic.slug)">
          {{ tr(topic.title) }}
        </NuxtLink>
      </h3>
      <p>{{ tr(topic.description) }}</p>
      <NuxtLink class="ia-card-link" :to="localePath('/knowledge/' + topic.slug)">
        {{ t('knowledgeReadGuide') }}
      </NuxtLink>
    </div>
  </article>
</template>
