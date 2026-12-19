<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { products } from '#shared/data/products'
import { suppliers } from '#shared/data/suppliers'
import { knowledgeTopics } from '#shared/data/knowledge'
import { DEFAULT_SITE_URL, absoluteUrl } from '#shared/utils/seo'

const route = useRoute()
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()

const slug = computed(() => String(route.params.category))
const category = computed(() => categories.find((entry) => entry.slug === slug.value))
if (!category.value) {
  throw createError({ statusCode: 404, statusMessage: 'Category not found' })
}
const current = computed(() => category.value!)
const categoryProducts = computed(() =>
  products.filter((product) => product.category_id === current.value.id),
)
const featuredProducts = computed(() => categoryProducts.value.slice(0, 6))
const relatedSuppliers = computed(() =>
  suppliers.filter((supplier) => supplier.primaryCategories.includes(current.value.id)),
)
const relatedTopics = computed(() =>
  knowledgeTopics.filter((topic) => topic.categorySlug === current.value.id),
)

const siteUrl = String(useRuntimeConfig().public.siteUrl || DEFAULT_SITE_URL).replace(/\/$/, '')
const canonical = computed(() =>
  absoluteUrl(siteUrl, String(locale.value), '/categories/' + current.value.slug),
)
const seoTitle = computed(() => tr(current.value.name) + ' | KAUP YACHT')
const seoDescription = computed(() => tr(current.value.summary))
const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: tr(current.value.name),
      description: tr(current.value.summary),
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
          name: tr(current.value.name),
          item: canonical.value,
        },
      ],
    },
  ],
}))

useYachtSeo({
  title: seoTitle,
  description: seoDescription,
  path: () => '/categories/' + current.value.slug,
  index: true,
  image: current.value.image,
  jsonLd,
})

function fieldSummary(field: (typeof current.value.fields)[number]) {
  if (field.type === 'enum') {
    return field.options.map((option) => tr(option.label)).join(' / ')
  }
  if (field.type === 'number') return t('min') + ' – ' + t('max')
  return '—'
}
</script>

<template>
  <div>
    <div class="ia-breadcrumbs container">
      <NuxtLink :to="localePath('/')">{{ t('siteNavHome') }}</NuxtLink>
      <span>/</span>
      <NuxtLink :to="localePath('/products')">{{ t('siteNavProducts') }}</NuxtLink>
      <span>/</span>
      <span>{{ tr(current.name) }}</span>
    </div>

    <section class="ia-page-head">
      <div class="container">
        <div>
          <div class="eyebrow">{{ current.number }} · {{ t('categoryLandingTitle') }}</div>
          <h1>{{ tr(current.name) }}</h1>
          <p>{{ tr(current.introduction) }}</p>
          <div class="ia-button-row" style="margin-top: 22px">
            <NuxtLink
              class="button"
              :to="{ path: localePath('/products'), query: { category: current.id } }"
            >
              {{ t('categoryBrowseProducts') }} →
            </NuxtLink>
            <NuxtLink
              class="button secondary"
              :to="{ path: localePath('/rfq'), query: { category: current.id } }"
            >
              {{ t('generalRfq') }}
            </NuxtLink>
          </div>
        </div>
        <div class="ia-hero-panel">
          <img :src="current.detailImage" :alt="tr(current.name)" />
        </div>
      </div>
    </section>

    <section class="ia-section container">
      <div class="ia-split">
        <div class="ia-aside-card">
          <h2>{{ t('categorySelectionNotes') }}</h2>
          <ul class="ia-list">
            <li v-for="note in current.selectionNotes" :key="note.en">{{ tr(note) }}</li>
          </ul>

          <h3>{{ t('subcategory') }}</h3>
          <div class="ia-chip-list">
            <NuxtLink
              v-for="subcategory in current.subcategories"
              :key="subcategory.id"
              class="ia-chip"
              :to="{
                path: localePath('/products'),
                query: { category: current.id, subcategory: subcategory.id },
              }"
            >
              {{ tr(subcategory.name) }}
            </NuxtLink>
          </div>

          <h3>{{ t('parameters') }}</h3>
          <table class="ia-meta-table">
            <tbody>
              <tr v-for="field in current.fields" :key="field.key">
                <th scope="row">
                  {{ tr(field.label) }}
                  <span v-if="field.required" aria-hidden="true">*</span>
                </th>
                <td>{{ fieldSummary(field) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <aside class="ia-aside-card">
          <h3>{{ t('categoryApplications') }}</h3>
          <div class="ia-chip-list">
            <span v-for="application in current.applications" :key="application.en" class="ia-chip">
              {{ tr(application) }}
            </span>
          </div>
          <table class="ia-meta-table" style="margin-top: 20px">
            <tbody>
              <tr>
                <th scope="row">{{ t('productsLabel') }}</th>
                <td>{{ categoryProducts.length }}</td>
              </tr>
              <tr>
                <th scope="row">{{ t('siteNavSuppliers') }}</th>
                <td>{{ relatedSuppliers.length }}</td>
              </tr>
              <tr>
                <th scope="row">{{ t('siteNavKnowledge') }}</th>
                <td>{{ relatedTopics.length }}</td>
              </tr>
            </tbody>
          </table>
          <NuxtLink
            class="button full-width"
            style="margin-top: 18px"
            :to="{ path: localePath('/rfq'), query: { category: current.id } }"
          >
            {{ t('generalRfq') }} →
          </NuxtLink>
        </aside>
      </div>
    </section>

    <section class="ia-section container">
      <SectionHead eyebrow="FAQ" :title="t('categoryFaq')" :description="tr(current.summary)" />
      <div class="ia-faq">
        <details v-for="entry in current.faq" :key="entry.question.en">
          <summary>{{ tr(entry.question) }}</summary>
          <p>{{ tr(entry.answer) }}</p>
        </details>
      </div>
    </section>

    <section class="section container">
      <SectionHead
        eyebrow="PRODUCTS"
        :title="t('categoryFeaturedProducts')"
        :description="tr(current.summary)"
      >
        <NuxtLink
          class="text-link"
          :to="{ path: localePath('/products'), query: { category: current.id } }"
        >
          {{ t('viewAllProducts') }} →
        </NuxtLink>
      </SectionHead>
      <div class="product-grid">
        <ProductCard v-for="product in featuredProducts" :key="product.id" :product="product" />
      </div>
    </section>

    <section v-if="relatedSuppliers.length" class="section container">
      <SectionHead
        eyebrow="SUPPLIERS"
        :title="t('categorySuppliers')"
        :description="t('homeSuppliersDesc')"
      >
        <NuxtLink class="text-link" :to="localePath('/suppliers')">
          {{ t('viewAllSuppliers') }} →
        </NuxtLink>
      </SectionHead>
      <div class="ia-grid ia-grid-4">
        <SupplierCard
          v-for="supplier in relatedSuppliers"
          :key="supplier.slug"
          :supplier="supplier"
        />
      </div>
    </section>

    <section v-if="relatedTopics.length" class="ia-section ia-section-muted">
      <div class="container">
        <SectionHead
          eyebrow="KNOWLEDGE"
          :title="t('categoryKnowledge')"
          :description="t('homeKnowledgeDesc')"
        >
          <NuxtLink class="text-link" :to="localePath('/knowledge')">
            {{ t('viewAllKnowledge') }} →
          </NuxtLink>
        </SectionHead>
        <div class="ia-grid ia-grid-3">
          <KnowledgeCard v-for="topic in relatedTopics" :key="topic.slug" :topic="topic" />
        </div>
      </div>
    </section>

    <section class="section container">
      <div class="quote-banner">
        <div>
          <h2>{{ t('homeRfqBandTitle') }}</h2>
          <p>{{ t('homeRfqBandDesc') }}</p>
        </div>
        <NuxtLink
          class="button dark"
          :to="{ path: localePath('/rfq'), query: { category: current.id } }"
        >
          {{ t('homeStartRfq') }} →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
