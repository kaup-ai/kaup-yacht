<script setup lang="ts">
import { exhibitions } from '#shared/data/editorial'

const route = useRoute()
const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const slug = computed(() => String(route.params.slug))
const entry = computed(() => exhibitions.find((item) => item.slug === slug.value))
if (!entry.value) {
  throw createError({ statusCode: 404, statusMessage: 'Exhibition entry not found' })
}
const current = computed(() => entry.value!)
const related = computed(() =>
  exhibitions.filter((item) => item.slug !== current.value.slug).slice(0, 3),
)

useYachtSeo({
  title: computed(() => tr(current.value.title) + ' | KAUP YACHT'),
  description: computed(() => tr(current.value.summary)),
  path: () => '/exhibitions/' + current.value.slug,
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
      <NuxtLink :to="localePath('/exhibitions')">{{ t('siteNavExhibitions') }}</NuxtLink>
      <span>/</span>
      <span>{{ tr(current.title) }}</span>
    </div>

    <article class="ia-split">
      <div class="ia-aside-card">
        <div class="ia-badge-row">
          <DemoBadge :label="t('exhibitionsDemoLabel')" />
          <span class="ia-note">{{ current.date }}</span>
          <span v-if="current.location" class="ia-note">{{ tr(current.location) }}</span>
        </div>
        <h1 style="margin: 14px 0 12px; font-size: 36px; line-height: 1.2">
          {{ tr(current.title) }}
        </h1>
        <div class="ia-prose">
          <p>{{ tr(current.summary) }}</p>
          <p>{{ t('editorialDemoNotice') }}</p>
        </div>
        <table class="ia-meta-table" style="margin-top: 16px">
          <tbody>
            <tr>
              <th scope="row">{{ t('editorialDate') }}</th>
              <td>{{ current.date }}</td>
            </tr>
            <tr v-if="current.location">
              <th scope="row">{{ t('editorialLocation') }}</th>
              <td>{{ tr(current.location) }}</td>
            </tr>
          </tbody>
        </table>
        <div class="ia-button-row" style="margin-top: 22px">
          <NuxtLink class="button secondary" :to="localePath('/exhibitions')">
            {{ t('exhibitionsBack') }} →
          </NuxtLink>
          <NuxtLink class="button" :to="localePath('/rfq')"> {{ t('generalRfq') }} → </NuxtLink>
        </div>
      </div>
      <aside class="ia-hero-panel">
        <img :src="current.image" :alt="tr(current.title)" />
      </aside>
    </article>

    <section class="section">
      <SectionHead eyebrow="MORE DEMO EVENTS" :title="t('exhibitionsPageTitle')" />
      <EditorialGrid :items="related" base-path="/exhibitions" kind="exhibitions" />
    </section>
  </div>
</template>
