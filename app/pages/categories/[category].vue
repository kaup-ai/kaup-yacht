<script setup lang="ts">
import { mediaSize } from '~/utils/mediaSize'
import { categories } from '#shared/data/buyerCategories'
import { fleet, boatTypes, roleOf, coverOf, isRendering } from '#shared/utils/fleet'
import { sourcing } from '#shared/data/sourcing'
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
const isBoats = computed(() => current.value.id === 'boats')
const detail = computed(() => sourcing[current.value.id])
const link = useInquiryLink()
const picks = ['ow-s90', 'grandsea-hd-190a', 'haifa-qw620']
  .map((slug) => fleet.find((p) => p.slug === slug))
  .filter((b) => !!b)
const families = boatTypes.flatMap((type) => {
  const group = fleet.filter((item) => roleOf(item) === type.id)
  const example = group.find((item) => !isRendering(item)) || group[0]
  return example
    ? [{ type, count: group.length, image: coverOf(example), render: isRendering(example) }]
    : []
})
const relatedTopics = computed(() =>
  knowledgeTopics.filter((topic) => topic.categorySlug === current.value.id).slice(0, 3),
)

const siteUrl = String(useRuntimeConfig().public.siteUrl || DEFAULT_SITE_URL).replace(/\/$/, '')
const canonical = computed(() =>
  absoluteUrl(siteUrl, String(locale.value), '/categories/' + current.value.slug),
)
const seoTitle = computed(
  () => tr(current.value.name) + tr({ en: ' – Buying Guide', zh: ' · 选购指南' }) + ' | KAUP YACHT',
)
const seoDescription = computed(() => tr(detail.value.intro))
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
  image: () => current.value.image,
  jsonLd,
})

function forType(key: string) {
  return {
    path: localePath(isBoats.value ? '/products' : '/rfq'),
    query: { category: current.value.id, subcategory: key },
  }
}
</script>
<template>
  <div>
    <div class="container">
      <nav class="ia-breadcrumbs" :aria-label="t('breadcrumbNavigation')">
        <NuxtLink :to="localePath('/')">{{ t('siteNavHome') }}</NuxtLink> /
        <span aria-current="page">{{ tr(current.name) }}</span>
      </nav>
    </div>
    <section class="ia-page-head category-banner">
      <div class="container">
        <div>
          <div class="eyebrow">{{ current.number }} · {{ t('categoryLandingTitle') }}</div>
          <h1>{{ tr(current.name) }}</h1>
          <p>{{ tr(detail.intro) }}</p>
          <div class="ia-button-row">
            <NuxtLink v-if="isBoats" class="button" :to="localePath('/products')"
              >{{ t('allBoats') }} ({{ fleet.length }}) →</NuxtLink
            >
            <NuxtLink class="button" :class="{ secondary: isBoats }" :to="link"
              >{{ t('generalRfq') }} ↗</NuxtLink
            >
          </div>
        </div>
        <div class="ia-hero-panel">
          <img
            v-bind="mediaSize(current.detailImage, '(max-width:900px) 94vw,560px')"
            :src="current.detailImage"
            alt=""
            fetchpriority="high"
          />
        </div>
      </div>
    </section>
    <div class="container">
      <section v-if="isBoats" class="category-types" aria-labelledby="type-index">
        <h2 id="type-index">{{ t('productRoles') }}</h2>
        <div class="type-directory">
          <NuxtLink v-for="family in families" :key="family.type.id" :to="forType(family.type.id)">
            <div class="type-view">
              <img
                :src="family.image"
                v-bind="
                  mediaSize(family.image, '(max-width:650px) 46vw,(max-width:940px) 32vw,300px')
                "
                alt=""
                loading="lazy"
                decoding="async"
              />
              <small v-if="family.render">{{ t('renderBadge') }}</small>
            </div>
            <div class="type-label">
              <h3>{{ tr(family.type.name) }}</h3>
              <div class="type-info">
                <span>{{ t('typeResults', { count: family.count }, family.count) }}</span><UIcon
                  name="i-lucide-arrow-up-right"
                  aria-hidden="true"
                />
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>
      <div class="prep" :class="{ 'boat-prep': isBoats }">
        <section class="panel">
          <h2>{{ t('prepareProject') }}</h2>
          <ol>
            <li v-for="p in detail.points" :key="p.en">{{ tr(p) }}</li>
          </ol>
        </section>
        <section v-if="!isBoats" class="panel types">
          <h2>{{ t('scopeTitle') }}</h2>
          <NuxtLink v-for="s in current.subcategories" :key="s.id" :to="forType(s.id)">
            {{ tr(s.name) }}<span aria-hidden="true">↗</span></NuxtLink
          >
        </section>
      </div>
      <section v-if="isBoats" class="examples">
        <SectionHead :title="t('boatPicks')"
          ><NuxtLink class="text-link" :to="localePath('/products')"
            >{{ t('allBoats') }} →</NuxtLink
          ></SectionHead
        >
        <div class="product-grid decks">
          <ProductCard v-for="p in picks" :key="p.id" :product="p" preview />
        </div>
      </section>
      <section class="faq">
        <SectionHead :title="t('projectQA')" />
        <div class="ia-faq">
          <details v-for="entry in detail.faq" :key="entry.question.en">
            <summary>{{ tr(entry.question) }}</summary>
            <p>{{ tr(entry.answer) }}</p>
          </details>
        </div>
      </section>
      <section v-if="relatedTopics.length" class="examples">
        <SectionHead :title="t('guideLinks')"
          ><NuxtLink class="text-link" :to="localePath('/knowledge')"
            >{{ t('homeAllGuides') }} →</NuxtLink
          ></SectionHead
        >
        <div class="ia-grid ia-grid-3">
          <KnowledgeCard v-for="topic in relatedTopics" :key="topic.slug" :topic="topic" />
        </div>
      </section>
      <div class="direct">
        <NuxtLink :to="link" class="button">{{ tr(current.name) }} · {{ t('rfqCta') }} ↗</NuxtLink>
      </div>
    </div>
  </div>
</template>
<style scoped>
.ia-button-row {
  margin-top: 24px;
}
.prep {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 26px;
  margin-block: 36px;
  align-items: start;
}
.panel {
  padding: 26px;
  margin: 0;
}
.panel h2 {
  font-size: 21px;
  font-weight: 620;
}
ol {
  display: grid;
  gap: 17px;
  list-style: decimal;
  padding-left: 22px;
  color: #2d4a5e;
  font-size: 16px;
  line-height: 1.75;
}
li::marker {
  color: var(--ocean);
  font-weight: 650;
}
.types a {
  display: flex;
  gap: 12px;
  justify-content: space-between;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 600;
}
.types a:hover {
  text-decoration: underline;
}
.types span {
  color: var(--ocean);
}
.faq,
.examples {
  margin-block: 48px;
}
.ia-faq summary {
  font-size: 17px;
}
.ia-faq p {
  font-size: 16px;
  line-height: 1.7;
}
.direct {
  margin-bottom: 62px;
  text-align: center;
}
@media (max-width: 790px) {
  .prep {
    grid-template-columns: 1fr;
    gap: 18px;
    margin-block: 23px;
  }
  .panel {
    padding: 19px;
  }
  .direct a {
    white-space: normal;
  }
}
.category-banner {
  padding: 38px 0 40px;
  background: linear-gradient(115deg, #0b293e 8%, #113951 62%, #075965);
}
.category-banner .container {
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(32px, 6vw, 96px);
}
.category-banner p {
  font-size: 16px;
  line-height: 1.7;
  color: #deebef;
}
.category-banner .eyebrow {
  font-size: 11px;
  color: #a8dcdf;
  line-height: 1.45;
}
.category-banner h1 {
  font-weight: 640;
  letter-spacing: -0.03em;
}
.category-banner .ia-hero-panel {
  border-radius: 6px;
}
.category-banner .ia-hero-panel img {
  height: clamp(224px, 20vw, 275px);
  opacity: 1;
}
.category-types {
  margin-top: clamp(28px, 3.8vw, 50px);
}
.category-types h2 {
  font-size: clamp(23px, 2.3vw, 34px);
  line-height: 1.3;
  letter-spacing: -0.024em;
  font-weight: 630;
  margin: 0 0 20px;
}
.type-directory {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}
.type-directory a {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: white;
  border: 1px solid var(--line);
  border-radius: 6px;
  overflow: hidden;
  color: var(--ink);
  transition: border-color 0.16s;
}
.type-directory a:hover {
  border-color: #72979f;
  color: var(--ocean);
}
.type-view {
  position: relative;
  aspect-ratio: 1.95;
  background: #d5e4e8;
}
.type-view img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.type-view small {
  position: absolute;
  bottom: 5px;
  left: 5px;
  color: white;
  font-size: 11px;
  background: #092d44ed;
  padding: 2px 5px;
  border-radius: 3px;
}
.type-label {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  justify-content: space-between;
  padding: 16px 17px 13px;
}
.type-label h3 {
  font-size: clamp(16px, 1.35vw, 20px);
  font-weight: 640;
  line-height: 1.37;
  letter-spacing: -0.01em;
  margin: 0;
  overflow-wrap: anywhere;
}
.type-info {
  font-size: 14px;
  line-height: 1.45;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 3px;
}
.type-info .iconify {
  color: var(--ocean);
  font-size: 18px;
  flex-shrink: 0;
}
.boat-prep {
  grid-template-columns: 1fr;
}
.boat-prep ol {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  list-style: none;
  padding: 0;
  counter-reset: step;
  gap: 24px;
}
.boat-prep li {
  display: grid;
  gap: 10px;
  font-size: 15px;
  line-height: 1.7;
  align-content: start;
}
.boat-prep li:before {
  counter-increment: step;
  content: counter(step, decimal-leading-zero);
  font-size: 14px;
  line-height: 1.4;
  letter-spacing: 0.08em;
  font-weight: 640;
  color: #00676b;
}
@media (max-width: 940px) {
  .type-directory {
    gap: 12px;
  }
  .type-label {
    padding: 13px 12px 11px;
  }
  .category-banner .container {
    gap: 26px;
  }
}
@media (max-width: 790px) {
  .category-banner {
    padding-block: 29px 26px;
  }
  .category-banner .container {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
  .category-banner .ia-hero-panel,
  .category-banner .ia-hero-panel img {
    min-height: 0;
    height: clamp(134px, 36vw, 190px);
  }
  .category-banner p {
    font-size: 15px;
  }
  .category-banner .button {
    font-size: 14px;
    padding: 12px 15px;
    min-height: 46px;
  }
  .type-directory {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .boat-prep ol {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .boat-prep li {
    grid-template-columns: auto 1fr;
    gap: 12px;
    align-items: baseline;
  }
  .prep:not(.boat-prep) .types {
    order: -1;
  }
}
@media (max-width: 460px) {
  .category-banner .ia-button-row {
    gap: 8px;
    margin-top: 18px;
  }
  .category-banner .button {
    font-size: 13px;
    padding-inline: 10px;
  }
  .type-directory {
    gap: 12px;
  }
  .type-label h3 {
    font-size: 15px;
  }
  .type-info {
    font-size: 13px;
  }
  .type-view {
    aspect-ratio: 1.73;
  }
  .category-types h2 {
    margin-bottom: 15px;
  }
}
@media (max-width: 350px) {
  .category-banner .button {
    padding-inline: 8px;
    font-size: 12px;
  }
  .type-label {
    padding: 11px;
  }
  .type-directory {
    gap: 10px;
  }
}
</style>
