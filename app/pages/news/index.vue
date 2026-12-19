<script setup lang="ts">
import { news } from '#shared/data/editorial'

const { t } = useI18n()

useYachtSeo({
  title: computed(() => t('newsPageTitle') + ' | KAUP YACHT'),
  description: computed(() => t('newsPageDesc')),
  path: '/news',
  index: false,
})
</script>

<template>
  <div>
    <section class="ia-page-head">
      <div class="container">
        <div>
          <div class="eyebrow">EDITORIAL / DEMO</div>
          <h1>{{ t('newsPageTitle') }}</h1>
          <p>{{ t('newsPageDesc') }}</p>
        </div>
        <div class="ia-head-actions">
          <DemoBadge :label="t('newsDemoLabel')" />
        </div>
      </div>
    </section>
    <section class="ia-section container">
      <div class="ia-callout" style="margin-bottom: 24px">
        {{ t('editorialDemoNotice') }}
      </div>
      <EditorialGrid :items="news" base-path="/news" kind="news" />
    </section>
  </div>
</template>
