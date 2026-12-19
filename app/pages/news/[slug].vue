<script setup lang="ts">
import { news } from '#shared/data/editorial'

const route = useRoute()
const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const slug = computed(() => String(route.params.slug))
const entry = computed(() => news.find((item) => item.slug === slug.value))
if (!entry.value) {
  throw createError({ statusCode: 404, statusMessage: 'Editorial entry not found' })
}
const current = computed(() => entry.value!)
const related = computed(() => news.filter((item) => item.slug !== current.value.slug).slice(0, 3))

useYachtSeo({
  title: computed(() => tr(current.value.title) + ' | KAUP YACHT'),
  description: computed(() => tr(current.value.summary)),
  path: () => '/news/' + current.value.slug,
  index: false,
  type: 'article',
  image: current.value.image,
})
</script>

<template>
  <div v-if="entry" class="container">
    <div class="ia-breadcrumbs">
      <NuxtLink :to="localePath('/')">{{ t('siteNavHome') }}</NuxtLink>
      <span>/</span>
      <NuxtLink :to="localePath('/news')">{{ t('siteNavNews') }}</NuxtLink>
      <span>/</span>
      <span>{{ tr(current.title) }}</span>
    </div>

    <article class="ia-split">
      <div class="ia-aside-card">
        <div class="ia-badge-row">
          <DemoBadge :label="t('newsDemoLabel')" />
          <span class="ia-note">{{ current.date }}</span>
        </div>
        <h1 style="margin: 14px 0 12px; font-size: 36px; line-height: 1.2">
          {{ tr(current.title) }}
        </h1>
        <div class="ia-prose">
          <p>{{ tr(current.summary) }}</p>
          <p>{{ t('editorialDemoNotice') }}</p>
        </div>
        <div class="ia-button-row" style="margin-top: 22px">
          <NuxtLink class="button secondary" :to="localePath('/news')">
            {{ t('newsBack') }} →
          </NuxtLink>
          <NuxtLink class="button" :to="localePath('/rfq')"> {{ t('generalRfq') }} → </NuxtLink>
        </div>
      </div>
      <aside class="ia-hero-panel">
        <img :src="current.image" :alt="tr(current.title)" />
      </aside>
    </article>

    <section class="section">
      <SectionHead eyebrow="MORE DEMO NOTES" :title="t('newsPageTitle')" />
      <EditorialGrid :items="related" base-path="/news" kind="news" />
    </section>
  </div>
</template>
