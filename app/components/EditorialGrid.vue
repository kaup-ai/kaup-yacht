<script setup lang="ts">
import type { EditorialEntry } from '#shared/types/catalog'

const props = withDefaults(
  defineProps<{
    items: EditorialEntry[]
    basePath: '/news' | '/exhibitions'
    kind?: 'news' | 'exhibitions'
  }>(),
  { kind: 'news' },
)
const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const demoLabel = computed(() =>
  props.kind === 'exhibitions' ? t('exhibitionsDemoLabel') : t('newsDemoLabel'),
)
</script>

<template>
  <div class="ia-grid ia-grid-4">
    <article v-for="entry in items" :key="entry.slug" class="ia-card">
      <NuxtLink class="ia-card-media" :to="localePath(basePath + '/' + entry.slug)">
        <img :src="entry.image" :alt="tr(entry.title)" loading="lazy" decoding="async" />
        <DemoBadge :label="demoLabel" />
      </NuxtLink>
      <div class="ia-card-body">
        <div class="ia-card-meta">
          <span>{{ entry.date }}</span>
          <span v-if="entry.location">{{ tr(entry.location) }}</span>
        </div>
        <h3>
          <NuxtLink :to="localePath(basePath + '/' + entry.slug)">
            {{ tr(entry.title) }}
          </NuxtLink>
        </h3>
        <p>{{ tr(entry.summary) }}</p>
        <NuxtLink class="ia-card-link" :to="localePath(basePath + '/' + entry.slug)">
          {{ t('viewDetails') }}
        </NuxtLink>
      </div>
    </article>
  </div>
</template>
