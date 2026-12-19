<script setup lang="ts">
import { exhibitions } from '#shared/data/editorial'

const { t } = useI18n()

useYachtSeo({
  title: computed(() => t('exhibitionsPageTitle') + ' | KAUP YACHT'),
  description: computed(() => t('exhibitionsPageDesc')),
  path: '/exhibitions',
  index: false,
})
</script>

<template>
  <div>
    <section class="ia-page-head">
      <div class="container">
        <div>
          <div class="eyebrow">INDUSTRIAL CALENDAR / DEMO</div>
          <h1>{{ t('exhibitionsPageTitle') }}</h1>
          <p>{{ t('exhibitionsPageDesc') }}</p>
        </div>
        <div class="ia-head-actions">
          <DemoBadge :label="t('exhibitionsDemoLabel')" />
        </div>
      </div>
    </section>
    <section class="ia-section container">
      <div class="ia-callout" style="margin-bottom: 24px">
        {{ t('editorialDemoNotice') }}
      </div>
      <EditorialGrid :items="exhibitions" base-path="/exhibitions" kind="exhibitions" />
    </section>
  </div>
</template>
