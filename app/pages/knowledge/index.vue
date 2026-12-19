<script setup lang="ts">
import { knowledgeTopics } from '#shared/data/knowledge'
import { DEFAULT_SITE_URL, absoluteUrl } from '#shared/utils/seo'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const siteUrl = String(useRuntimeConfig().public.siteUrl || DEFAULT_SITE_URL).replace(/\/$/, '')
const canonical = computed(() => absoluteUrl(siteUrl, String(locale.value), '/knowledge'))
const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: t('knowledgePageTitle'),
      description: t('knowledgePageDesc'),
      url: canonical.value,
      inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en',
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
          item: canonical.value,
        },
      ],
    },
  ],
}))

useYachtSeo({
  title: computed(() => t('knowledgePageTitle') + ' | KAUP YACHT'),
  description: computed(() => t('knowledgePageDesc')),
  path: '/knowledge',
  index: true,
  image: '/images/categories/boats.webp',
  jsonLd,
})
</script>

<template>
  <div>
    <section class="ia-page-head">
      <div class="container">
        <div>
          <div class="eyebrow">ENGINEERING KNOWLEDGE</div>
          <h1>{{ t('knowledgePageTitle') }}</h1>
          <p>{{ t('knowledgePageDesc') }}</p>
          <div class="ia-button-row" style="margin-top: 22px">
            <NuxtLink class="button" :to="localePath('/products')">
              {{ t('browseProducts') }} →
            </NuxtLink>
            <NuxtLink class="button secondary" :to="localePath('/rfq')">
              {{ t('generalRfq') }}
            </NuxtLink>
          </div>
        </div>
        <div class="ia-hero-panel">
          <img src="/images/categories/boats.webp" :alt="t('knowledgePageTitle')" />
        </div>
      </div>
    </section>

    <section class="ia-section container">
      <div class="ia-grid ia-grid-3">
        <KnowledgeCard v-for="topic in knowledgeTopics" :key="topic.slug" :topic="topic" />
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
