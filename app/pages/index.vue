<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { products } from '#shared/data/products'
import { suppliers } from '#shared/data/suppliers'
import { knowledgeTopics } from '#shared/data/knowledge'
import { applications, exhibitions, news } from '#shared/data/editorial'
import { DEFAULT_SITE_URL, absoluteUrl } from '#shared/utils/seo'

const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()

const heroQuery = ref('')

function submitHeroSearch() {
  const q = heroQuery.value.trim()
  return navigateTo({ path: localePath('/products'), query: q ? { q } : {} })
}

const featuredIds = ['ow-s60', 'ow-x62', 'haifa-w420b', 'haifa-dz2100', 'p05', 'p09']
const featuredProducts = computed(() =>
  featuredIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product)),
)
const featuredSuppliers = computed(() =>
  suppliers.filter((supplier) => supplier.source === 'brochure').slice(0, 4),
)
const featuredTopics = computed(() => knowledgeTopics.slice(0, 3))

const siteUrl = String(useRuntimeConfig().public.siteUrl || DEFAULT_SITE_URL).replace(/\/$/, '')
const seoTitle = computed(() =>
  locale.value === 'zh'
    ? 'KAUP YACHT 御海行｜船艇、配件与售前售后'
    : 'KAUP YACHT | Boats, parts & after-sales support',
)
const seoDescription = computed(() => t('heroDesc'))
const canonicalHome = computed(() => absoluteUrl(siteUrl, String(locale.value), '/'))
const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'KAUP YACHT',
      alternateName: '御海行',
      url: siteUrl,
      logo: siteUrl + '/favicon.svg',
    },
    {
      '@type': 'WebSite',
      name: 'KAUP YACHT',
      url: canonicalHome.value,
      inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en',
    },
  ],
}))

useYachtSeo({
  title: seoTitle,
  description: seoDescription,
  path: '/',
  index: true,
  image: '/images/scenes/hero.webp',
  jsonLd,
})
</script>

<template>
  <div>
    <section class="hero">
      <div class="container">
        <img class="hero-art" src="/images/scenes/hero.webp" alt="" />
        <div class="hero-copy">
          <div class="eyebrow">{{ t('heroNote') }}</div>
          <h1>{{ t('heroTitle') }}</h1>
          <p>{{ t('heroDesc') }}</p>
          <form class="hero-search-form" role="search" @submit.prevent="submitHeroSearch">
            <label class="sr-only" for="hero-search">{{ t('siteSearchLabel') }}</label>
            <input
              id="hero-search"
              v-model="heroQuery"
              type="search"
              name="q"
              :placeholder="t('homeSearchPlaceholder')"
            />
            <button type="submit">{{ t('searchButton') }}</button>
          </form>
          <div class="hero-actions">
            <NuxtLink class="button" :to="localePath('/products')"> {{ t('browse') }} → </NuxtLink>
            <NuxtLink class="button secondary" :to="localePath('/rfq')">
              {{ t('generalRfq') }}
            </NuxtLink>
          </div>
          <div class="hero-rule" aria-hidden="true">
            <span>MOTORBOATS</span>
            <span>YACHTS</span>
            <span>FISHING</span>
            <span>SPORTFISHING</span>
          </div>
        </div>
        <div class="hero-caption">{{ t('heroCaption') }}</div>
      </div>
    </section>

    <div class="ia-fact-strip">
      <div class="container">
        <div class="ia-fact-grid">
          <div class="ia-fact">
            <strong>{{ products.length }}</strong>
            <span>{{ t('homeFactsProducts') }}</span>
          </div>
          <div class="ia-fact">
            <strong>{{ categories.length }}</strong>
            <span>{{ t('homeFactsCategories') }}</span>
          </div>
          <div class="ia-fact">
            <strong>{{ suppliers.length }}</strong>
            <span>{{ t('homeFactsSuppliers') }}</span>
          </div>
          <div class="ia-fact">
            <strong>{{ knowledgeTopics.length }}</strong>
            <span>{{ t('homeFactsGuides') }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="trust-strip">
      <div class="container trust-grid">
        <div class="trust-item">
          <div class="trust-symbol"><UIcon name="i-lucide-file-check" aria-hidden="true" /></div>
          <div>
            <h3>{{ t('certified') }}</h3>
            <p>{{ t('trustDesc1') }}</p>
          </div>
        </div>
        <div class="trust-item">
          <div class="trust-symbol"><UIcon name="i-lucide-compass" aria-hidden="true" /></div>
          <div>
            <h3>{{ t('compliant') }}</h3>
            <p>{{ t('trustDesc2') }}</p>
          </div>
        </div>
        <div class="trust-item">
          <div class="trust-symbol"><UIcon name="i-lucide-globe" aria-hidden="true" /></div>
          <div>
            <h3>{{ t('worldwide') }}</h3>
            <p>{{ t('trustDesc3') }}</p>
          </div>
        </div>
      </div>
    </div>

    <section class="section container">
      <SectionHead
        eyebrow="01 / CATEGORIES"
        :title="t('homeExploreCategories')"
        :description="t('homeExploreCategoriesDesc')"
      >
        <NuxtLink class="text-link" :to="localePath('/products')">
          {{ t('homeViewAll') }} →
        </NuxtLink>
      </SectionHead>
      <div class="category-grid">
        <CategoryCard v-for="category in categories" :key="category.id" :category="category" />
      </div>
    </section>

    <section class="section container">
      <SectionHead eyebrow="02 / FEATURED" :title="t('featured')" :description="t('featuredDesc')">
        <NuxtLink class="text-link" :to="localePath('/products')">
          {{ t('viewAllProducts') }} →
        </NuxtLink>
      </SectionHead>
      <div class="product-grid">
        <ProductCard v-for="product in featuredProducts" :key="product.id" :product="product" />
      </div>
    </section>

    <section class="section ia-section-muted">
      <div class="container">
        <SectionHead
          eyebrow="03 / APPLICATIONS"
          :title="t('homeApplicationsTitle')"
          :description="t('homeApplicationsDesc')"
        />
        <div class="ia-grid ia-grid-3">
          <article
            v-for="application in applications"
            :key="application.slug"
            class="ia-application-card"
          >
            <img
              :src="application.image"
              :alt="tr(application.name)"
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>
                <UIcon
                  v-if="application.slug === 'motor-yachts'"
                  name="i-lucide-ship"
                  aria-hidden="true"
                />
                <UIcon
                  v-else-if="application.slug === 'coastal-fishing'"
                  name="i-lucide-fish"
                  aria-hidden="true"
                />
                <UIcon
                  v-else-if="application.slug === 'patrol-utility'"
                  name="i-lucide-shield-check"
                  aria-hidden="true"
                />
                <UIcon
                  v-else-if="application.slug === 'passenger-tourism'"
                  name="i-lucide-users"
                  aria-hidden="true"
                />
                <UIcon
                  v-else-if="application.slug === 'sportfishing'"
                  name="i-lucide-compass"
                  aria-hidden="true"
                />
                <UIcon v-else name="i-lucide-wrench" aria-hidden="true" />
                {{ tr(application.name) }}
              </h3>
              <p>{{ tr(application.description) }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section container">
      <SectionHead
        eyebrow="04 / SUPPLIERS"
        :title="t('homeSuppliersTitle')"
        :description="t('homeSuppliersDesc')"
      >
        <NuxtLink class="text-link" :to="localePath('/suppliers')">
          {{ t('viewAllSuppliers') }} →
        </NuxtLink>
      </SectionHead>
      <div class="ia-grid ia-grid-4">
        <SupplierCard
          v-for="supplier in featuredSuppliers"
          :key="supplier.slug"
          :supplier="supplier"
        />
      </div>
    </section>

    <section class="section container">
      <SectionHead
        eyebrow="05 / KNOWLEDGE"
        :title="t('homeKnowledgeTitle')"
        :description="t('homeKnowledgeDesc')"
      >
        <NuxtLink class="text-link" :to="localePath('/knowledge')">
          {{ t('viewAllKnowledge') }} →
        </NuxtLink>
      </SectionHead>
      <div class="ia-grid ia-grid-3">
        <KnowledgeCard v-for="topic in featuredTopics" :key="topic.slug" :topic="topic" />
      </div>
    </section>

    <section class="section ia-section-muted">
      <div class="container">
        <SectionHead
          eyebrow="06 / EDITORIAL"
          :title="t('homeNewsTitle')"
          :description="t('homeNewsDesc')"
        >
          <NuxtLink class="text-link" :to="localePath('/news')">
            {{ t('viewAllNews') }} →
          </NuxtLink>
        </SectionHead>
        <EditorialGrid :items="news" base-path="/news" kind="news" />
      </div>
    </section>

    <section class="section container">
      <SectionHead
        eyebrow="07 / EXHIBITIONS"
        :title="t('homeExhibitionsTitle')"
        :description="t('homeExhibitionsDesc')"
      >
        <NuxtLink class="text-link" :to="localePath('/exhibitions')">
          {{ t('viewAllExhibitions') }} →
        </NuxtLink>
      </SectionHead>
      <EditorialGrid :items="exhibitions" base-path="/exhibitions" kind="exhibitions" />
    </section>

    <section class="section container">
      <div class="quote-banner">
        <div>
          <div class="eyebrow">{{ t('homeQuoteEyebrow') }}</div>
          <h2>{{ t('homeRfqBandTitle') }}</h2>
          <p>{{ t('homeRfqBandDesc') }}</p>
        </div>
        <NuxtLink class="button dark" :to="localePath('/rfq')">
          {{ t('homeStartRfq') }} →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
