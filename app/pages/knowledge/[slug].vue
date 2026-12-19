<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { knowledgeTopics } from '#shared/data/knowledge'
import { DEFAULT_SITE_URL, absoluteUrl } from '#shared/utils/seo'

const route = useRoute()
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()

const slug = computed(() => String(route.params.slug))
const topic = computed(() => knowledgeTopics.find((entry) => entry.slug === slug.value))
if (!topic.value) {
  throw createError({ statusCode: 404, statusMessage: 'Technical article not found' })
}
const current = computed(() => topic.value!)
const category = computed(() => categories.find((entry) => entry.id === current.value.categorySlug))

const { data: article } = await useAsyncData(
  () => 'knowledge-' + slug.value + '-' + locale.value,
  () =>
    queryCollection('knowledge')
      .where('translationKey', '=', slug.value)
      .where('language', '=', locale.value)
      .first(),
)
if (!article.value) {
  throw createError({ statusCode: 404, statusMessage: 'Technical article not found' })
}

const siteUrl = String(useRuntimeConfig().public.siteUrl || DEFAULT_SITE_URL).replace(/\/$/, '')
const canonical = computed(() =>
  absoluteUrl(siteUrl, String(locale.value), '/knowledge/' + current.value.slug),
)
const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      headline: tr(current.value.title),
      description: tr(current.value.description),
      inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en',
      mainEntityOfPage: canonical.value,
      publisher: {
        '@type': 'Organization',
        name: 'KAUP YACHT',
        url: siteUrl,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: locale.value === 'zh' ? '首页' : 'Home',
          item: absoluteUrl(siteUrl, String(locale.value), '/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: t('knowledgePageTitle'),
          item: absoluteUrl(siteUrl, String(locale.value), '/knowledge'),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: tr(current.value.title),
          item: canonical.value,
        },
      ],
    },
  ],
}))

const related = computed(() => {
  const active = current.value
  const sameCategory = knowledgeTopics.filter(
    (entry) => entry.slug !== active.slug && entry.categorySlug === active.categorySlug,
  )
  const others = knowledgeTopics.filter(
    (entry) => entry.slug !== active.slug && entry.categorySlug !== active.categorySlug,
  )
  return [...sameCategory, ...others].slice(0, 4)
})
const heroImage = computed(() => '/images/categories/' + (category.value?.id || 'boats') + '.webp')

useYachtSeo({
  title: computed(() => tr(current.value.title) + ' | KAUP YACHT'),
  description: computed(() => tr(current.value.description)),
  path: () => '/knowledge/' + current.value.slug,
  index: true,
  image: heroImage.value,
  type: 'article',
  jsonLd,
})
</script>

<template>
  <div v-if="topic">
    <div class="ia-breadcrumbs container">
      <NuxtLink :to="localePath('/')">{{ t('siteNavHome') }}</NuxtLink>
      <span>/</span>
      <NuxtLink :to="localePath('/knowledge')">{{ t('siteNavKnowledge') }}</NuxtLink>
      <span>/</span>
      <span>{{ tr(current.title) }}</span>
    </div>

    <section class="ia-page-head">
      <div class="container">
        <div>
          <div class="eyebrow">
            {{ t('knowledgeTechnicalGuide') }} / {{ String(current.order).padStart(2, '0') }}
          </div>
          <h1>{{ tr(current.title) }}</h1>
          <p>{{ tr(current.description) }}</p>
          <div class="ia-button-row" style="margin-top: 22px">
            <NuxtLink class="button secondary" :to="localePath('/knowledge')">
              {{ t('knowledgeBackToIndex') }}
            </NuxtLink>
            <NuxtLink class="button" :to="localePath('/rfq')"> {{ t('generalRfq') }} → </NuxtLink>
          </div>
        </div>
        <div class="ia-hero-panel">
          <img :src="heroImage" :alt="tr(current.title)" />
        </div>
      </div>
    </section>

    <section class="ia-section container">
      <div class="ia-split">
        <article class="ia-aside-card ia-prose">
          <ContentRenderer v-if="article" :value="article" />
        </article>
        <aside class="ia-aside-card">
          <h3>{{ t('knowledgeRelatedTopics') }}</h3>
          <p>{{ t('knowledgeRelatedTopicsDesc') }}</p>
          <div class="ia-list">
            <NuxtLink
              v-for="entry in related"
              :key="entry.slug"
              :to="localePath('/knowledge/' + entry.slug)"
              style="display: block; padding: 10px 0; border-top: 1px solid var(--line)"
            >
              <small class="ia-note">{{ String(entry.order).padStart(2, '0') }}</small>
              <strong style="display: block; margin-top: 3px">{{ tr(entry.title) }}</strong>
            </NuxtLink>
          </div>
          <NuxtLink class="button full-width" style="margin-top: 18px" :to="localePath('/rfq')">
            {{ t('homeStartRfq') }} →
          </NuxtLink>
        </aside>
      </div>
    </section>

    <section class="section container">
      <div class="quote-banner">
        <div>
          <h2>{{ t('knowledgeCtaTitle') }}</h2>
          <p>{{ t('knowledgeCtaDesc') }}</p>
        </div>
        <NuxtLink class="button dark" :to="localePath('/rfq')">
          {{ t('homeStartRfq') }} →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
