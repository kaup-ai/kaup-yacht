<script setup lang="ts">
import { reading } from '#shared/data/reader'
import { worksheet } from '#shared/utils/worksheets'
import { boatFor, coverOf, titleOf, galleryOf, isRendering } from '#shared/utils/fleet'
import { guideSection, readingMinutes } from '~/utils/guideSection'
import { mediaSize } from '~/utils/mediaSize'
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
      '@type': 'Article',
      author: {
        '@type': 'Organization',
        name: 'KAUP YACHT',
        url: absoluteUrl(siteUrl, locale.value, '/about'),
      },
      datePublished: '2026-12-24',
      dateModified: '2026-12-24',
      articleSection: t(guideSection(current.value.slug)),
      headline: tr(current.value.title),
      description: tr(current.value.description),
      inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en',
      mainEntityOfPage: canonical.value,
      image: siteUrl + heroImage.value,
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

const data = computed(() => reading[current.value.slug]!)
const boats = computed(() => data.value.ids.map((id) => boatFor(id)).filter((b) => !!b))
const { isSaved, addGroup } = useSelection()
const allSaved = computed(() => boats.value.every((b) => isSaved(b.id)))
const full = ref(false)
async function compareArticle() {
  full.value = !addGroup(boats.value.map((b) => b.id))
  if (!full.value) await navigateTo(localePath('/shortlist'))
}
watch(slug, () => {
  full.value = false
})
const related = computed(() => {
  const entries = knowledgeTopics.filter((g) => g.slug !== current.value.slug)
  const score = (key: string) => {
    const r = reading[key]
    return (
      (r?.section === data.value.section ? 2 : 0) +
      (r?.ids.some((id) => data.value.ids.includes(id)) ? 4 : 0)
    )
  }
  return entries.sort((a, b) => score(b.slug) - score(a.slug) || b.order - a.order).slice(0, 3)
})
const heroImage = computed(() => guideImage(current.value.slug))
const heroBoat = computed(() => boats.value.find((b) => galleryOf(b).includes(heroImage.value)))
const heroCaption = computed(() =>
  heroBoat.value
    ? [titleOf(heroBoat.value, locale.value), isRendering(heroBoat.value) ? t('renderBadge') : '']
        .filter(Boolean)
        .join(' · ')
    : tr(category.value?.name),
)
const hasWorksheet = computed(() => Boolean(worksheet(current.value.slug)))
useYachtSeo({
  title: () => tr(current.value.title) + ' | KAUP YACHT',
  description: () => tr(current.value.description),
  path: () => '/knowledge/' + current.value.slug,
  index: true,
  image: heroImage,
  type: 'article',
  jsonLd,
})
useHead(() => ({
  meta: [
    { property: 'article:published_time', content: '2026-12-24' },
    { property: 'article:modified_time', content: '2026-12-24' },
    { property: 'article:section', content: t(guideSection(current.value.slug)) },
  ],
}))
const link = useInquiryLink()
const copied = ref('')
const manual = ref('')
const box = ref<HTMLTextAreaElement>()
async function copy() {
  const content = tr(data.value.template)
  try {
    await navigator.clipboard.writeText(content)
    manual.value = ''
    copied.value = t('guideCopied')
  } catch {
    manual.value = content
    copied.value = t('guideFail')
    await nextTick()
    box.value?.focus()
    box.value?.select()
  }
}
</script>
<template>
  <div class="container reading-room">
    <nav class="ia-breadcrumbs" :aria-label="t('breadcrumbNavigation')">
      <NuxtLink :to="localePath('/')">{{ t('siteNavHome') }}</NuxtLink> /
      <NuxtLink :to="localePath('/knowledge')">{{ t('siteNavKnowledge') }}</NuxtLink> /
      <span>{{ t(guideSection(current.slug)) }}</span>
    </nav>
    <article>
      <header class="headline">
        <div>
          <div class="eyebrow">{{ t(guideSection(current.slug)) }}</div>
          <h1>{{ tr(current.title) }}</h1>
          <p>{{ tr(current.description) }}</p>
          <div class="byline">
            <NuxtLink :to="localePath('/about')" rel="author">{{ t('guideBy') }}</NuxtLink><time
              datetime="2026-12-24"
              >{{ t('guideDate') }}</time
            ><span>{{ t('guideMinutes', { count: readingMinutes(current.slug, locale) }) }}</span>
          </div>
          <ShareActions :url="canonical" :title="tr(current.title)" />
        </div>
        <figure>
          <img
            :src="heroImage"
            v-bind="mediaSize(heroImage, '(max-width:890px) 94vw, 510px')"
            :alt="heroCaption"
            fetchpriority="high"
          />
          <figcaption v-if="heroBoat">{{ heroCaption }}</figcaption>
        </figure>
      </header>
      <div class="article-layout">
        <aside>
          <nav v-if="article?.body.toc?.links.length" class="chapters" :aria-label="t('guideToc')">
            <h2>{{ t('guideToc') }}</h2>
            <a v-for="(part, i) in article.body.toc.links" :key="part.id" :href="'#' + part.id"
              ><span>{{ String(i + 1).padStart(2, '0') }}</span> {{ part.text }}</a
            >
            <a v-if="hasWorksheet" href="#worksheet" class="jump-sheet"
              ><UIcon name="i-lucide-calculator" aria-hidden="true" />{{ t('sheetJump') }}</a
            >
          </nav>
          <p>{{ t('guideQuoteNote') }}</p>
          <NuxtLink class="button" :to="link">{{ t('guideQuote') }} ↗</NuxtLink>
        </aside>
        <section class="copy">
          <ContentRenderer
            v-if="article"
            class="writing"
            :value="article"
            :prose="false"
            :components="{ a: 'prose-a' }"
          />
          <div class="tools no-print">
            <button type="button" @click="copy">
              <UIcon name="i-lucide-copy" aria-hidden="true" />{{ t('guideCopy') }}
            </button>
          </div>
          <p v-if="copied" role="status">{{ copied }}</p>
          <textarea v-if="manual" ref="box" :value="manual" readonly :aria-label="t('guideCopy')" />
          <NuxtLink class="button" :to="link">{{ t('guideQuote') }} ↗</NuxtLink>
          <GuideWorksheet v-if="hasWorksheet" :key="current.slug" :slug="current.slug" />
          <p v-if="boats.length" class="source">{{ t('sourceBody') }}</p>
          <div v-if="boats.length" class="guide-boats">
            <h2>{{ t('guideModels') }}</h2>
            <NuxtLink
              v-for="boat in boats"
              :key="boat.id"
              :to="localePath('/products/' + boat.slug)"
            >
              <img
                :src="coverOf(boat)"
                v-bind="mediaSize(coverOf(boat), '105px')"
                alt=""
                loading="lazy"
              />
              <strong>{{ titleOf(boat, locale) }}</strong><UIcon
                name="i-lucide-arrow-up-right"
                aria-hidden="true"
              />
            </NuxtLink>
            <div v-if="boats.length > 1" class="article-compare no-print">
              <button type="button" class="button dark" @click="compareArticle">
                <UIcon name="i-lucide-bookmark" aria-hidden="true" />
                {{ allSaved ? t('guideCompareReady') : t('guideCompare', { n: boats.length }) }}
              </button>
              <p v-if="full" role="status">
                {{ t('guideCompareFull') }}
                <NuxtLink class="text-link" :to="localePath('/shortlist')"
                  >{{ t('adjustList') }} →</NuxtLink
                >
              </p>
            </div>
          </div>
          <NuxtLink
            v-else-if="category"
            class="text-link topic-link"
            :to="localePath('/categories/' + category.slug)"
            >{{ tr(category.name) }} →</NuxtLink
          >
        </section>
      </div>
    </article>
    <section class="more-articles no-print">
      <SectionHead :title="t('guideReadMore')">
        <NuxtLink class="text-link" :to="localePath('/knowledge')"
          >{{ t('readAllGuides') }} →</NuxtLink
        >
      </SectionHead>
      <div class="ia-grid ia-grid-3">
        <KnowledgeCard v-for="other in related" :key="other.slug" :topic="other" />
      </div>
    </section>
  </div>
</template>
<style scoped>
.reading-room {
  padding-bottom: 70px;
}
.headline {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: clamp(28px, 5vw, 76px);
  align-items: center;
  border-block: 1px solid #c6d7de;
  padding-block: 38px;
}
.headline h1 {
  font-size: clamp(34px, 3.15vw, 50px);
  font-weight: 640;
  line-height: 1.12;
  letter-spacing: -0.035em;
  color: #0d3146;
  margin: 17px 0 20px;
  text-wrap: balance;
}
.headline h1:lang(zh) {
  line-height: 1.26;
  letter-spacing: 0;
}
.headline p {
  color: #38586c;
  font-size: 18px;
  line-height: 1.7;
  max-width: 590px;
  margin: 0 0 22px;
}
.headline img {
  width: 100%;
  aspect-ratio: 1.7;
  object-fit: cover;
  height: auto;
  border-radius: 6px;
}
figcaption {
  font-size: 12px;
  line-height: 1.5;
  margin-top: 6px;
  color: #4e697b;
}
.byline {
  display: flex;
  align-items: center;
  gap: 4px 14px;
  flex-wrap: wrap;
  color: #4d6879;
  font-size: 13px;
}
.byline a {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  color: #00686b;
  font-weight: 600;
}
.article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) min(28%, 308px);
  gap: clamp(36px, 6vw, 88px);
  margin: 46px auto 28px;
  max-width: 1150px;
  align-items: start;
}
aside {
  grid-column: 2;
  grid-row: 1;
  position: sticky;
  top: 23px;
  padding: 23px 0 0;
  border-top: 3px solid #086d70;
}
aside p {
  margin: 16px 0 11px;
  color: #496276;
  font-size: 14px;
}
aside .button {
  width: 100%;
  white-space: normal;
}
.chapters h2 {
  font-size: 19px;
  font-weight: 650;
  margin: 0 0 9px;
}
.chapters a {
  display: flex;
  gap: 10px;
  border-bottom: 1px solid #d1e1e7;
  padding: 11px 0;
  color: #224351;
  font-size: 14px;
  line-height: 1.55;
}
.chapters .jump-sheet {
  display: flex;
  align-items: center;
  color: #00676b;
  font-weight: 610;
}
.chapters a:hover {
  color: var(--ocean);
  text-decoration: underline;
}
.chapters a span {
  font-size: 12px;
  color: #00686a;
  font-variant-numeric: tabular-nums;
  line-height: 1.9;
}
.copy {
  grid-column: 1;
  grid-row: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.writing {
  font-size: 18px;
  line-height: 1.77;
  color: #203f52;
  text-wrap: pretty;
}
.writing:lang(zh) {
  line-height: 1.92;
  font-size: 17px;
}
.writing :deep(p) {
  margin: 0 0 19px;
}
.writing :deep(h2) {
  font-size: clamp(22px, 2vw, 28px);
  line-height: 1.3;
  margin: 40px 0 16px;
  color: #133246;
  font-weight: 650;
  letter-spacing: -0.015em;
  scroll-margin-top: 16px;
}
.writing :deep(h2:first-child) {
  margin-top: 0;
}
.writing :deep(a:not(h2 a)) {
  color: #00656a;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}
.writing :deep(a:hover) {
  color: #a53e0c;
}
.writing :deep(ul),
.writing :deep(ol) {
  padding: 0 0 0 26px;
  margin: 15px 0 24px;
  list-style: decimal;
}
.writing :deep(ul) {
  list-style: disc;
}
.writing :deep(li) {
  margin-bottom: 9px;
  padding-left: 6px;
}
.writing :deep(li::marker) {
  font-weight: 660;
  color: #00696b;
}
.writing :deep(blockquote) {
  padding: 22px 25px;
  background: #e4f0f1;
  border-left: 3px solid #00696b;
  color: #10354a;
  margin: 12px 0 22px;
  font-size: 17px;
  line-height: 1.76;
  border-radius: 0 5px 5px 0;
}
.writing :deep(blockquote p) {
  margin: 0;
}
.writing :deep(table) {
  width: 100%;
  background: white;
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 15px;
  line-height: 1.65;
  text-wrap: wrap;
}
.writing :deep(th),
.writing :deep(td) {
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid #d6e3e9;
  padding: 13px 14px;
}
.writing :deep(th) {
  background: #113449;
  color: white;
  font-weight: 640;
}
.writing :deep(th a) {
  color: white !important;
}
.writing :deep(tbody th) {
  background: #f1f6f8;
  color: #1b374e;
}
.tools,
.tools button {
  display: flex;
  align-items: center;
}
.tools {
  flex-wrap: wrap;
  gap: 0 22px;
  margin: 14px 0;
}
.tools button {
  gap: 6px;
  font-size: 14px;
  color: #00666a;
  min-height: 44px;
  font-weight: 600;
}
.tools button:hover {
  text-decoration: underline;
}
textarea {
  display: block;
  width: 100%;
  margin-bottom: 16px;
}
.guide-boats {
  margin-top: 28px;
  padding-top: 23px;
  border-top: 1px solid #cddbe3;
}
.guide-boats h2 {
  font-weight: 660;
  font-size: 21px;
}
.article-compare {
  margin-top: 20px;
}
.article-compare .button {
  white-space: normal;
  text-align: left;
}
.article-compare p {
  margin: 12px 0 0;
}
.guide-boats > a {
  display: flex;
  gap: 18px;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #d1dde3;
}
.guide-boats a:hover {
  color: var(--ocean);
}
.guide-boats img {
  flex: none;
  object-fit: cover;
  width: 105px;
  height: 68px;
  border-radius: 4px;
}
.guide-boats .iconify {
  margin-left: auto;
  font-size: 20px;
  flex: none;
}
.source {
  margin-top: 25px;
  color: #425e71;
  font-size: 14px;
}
.topic-link {
  display: block;
  margin-top: 23px;
}
.more-articles {
  padding-top: 48px;
}
@media (max-width: 900px) {
  .headline {
    grid-template-columns: minmax(0, 1fr);
    padding: 24px 0;
    gap: 20px;
  }
  .headline img {
    max-height: 360px;
  }
  .article-layout {
    display: flex;
    flex-direction: column;
    gap: 24px;
    margin-top: 25px;
  }
  aside {
    position: static;
    width: 100%;
    padding-top: 15px;
  }
  aside p,
  aside .button {
    display: none;
  }
  .chapters a {
    padding-block: 9px;
  }
  .writing,
  .writing:lang(zh) {
    font-size: 16px;
  }
  .copy {
    width: 100%;
  }
}
@media (max-width: 560px) {
  .headline h1 {
    font-size: 29px;
    line-height: 1.21;
  }
  .headline p {
    font-size: 16px;
    margin-bottom: 16px;
  }
  .writing :deep(th),
  .writing :deep(td) {
    padding: 10px 7px;
    font-size: 13px;
    line-height: 1.55;
    hyphens: auto;
  }
  .writing :deep(blockquote) {
    font-size: 16px;
    padding: 16px;
  }
  .writing :deep(h2) {
    margin-top: 28px;
  }
  .guide-boats a {
    gap: 12px;
    font-size: 14px;
  }
  .guide-boats img {
    width: 78px;
    height: 58px;
  }
}
@media print {
  .article-layout,
  .headline {
    display: block;
    margin: 0;
  }
  .headline figure,
  aside,
  .guide-boats,
  .ia-breadcrumbs {
    display: none;
  }
  .writing {
    font-size: 12pt;
  }
  .writing :deep(th) {
    color: black;
  }
}
</style>
