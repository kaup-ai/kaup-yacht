<script setup lang="ts">
import {
  boatFor,
  coverOf,
  titleOf,
  galleryOf,
  typeOfBoat,
  lengthOf,
  dimension,
  beamOf,
  widthKind,
  materialOf,
  localValue,
  isSeries,
  suggestions,
  findSpec,
  drives,
  referenceCode,
} from '#shared/utils/fleet'
import { questions, summaryOf, paragraphsOf } from '#shared/data/modelNotes'
import { reviewedModels, photoHold } from '#shared/data/review'
import { absoluteUrl, publicRoot } from '#shared/utils/seo'
import { buyingNote } from '#shared/data/buyingNotes'
import { forBoat } from '#shared/utils/reading'

const route = useRoute()
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const { unit, items, isSaved } = useSelection()
const slug = String(route.params.slug)
const { location: backToResults, last } = useCatalogReturn()
const boat = boatFor(slug)
if (!boat) throw createError({ statusCode: 404, statusMessage: 'Boat not found' })
const overview = ref<HTMLElement>()
const beyondActions = ref(false)
let actionObserver: IntersectionObserver | undefined
onMounted(() => {
  if (!overview.value || !('IntersectionObserver' in window)) return
  actionObserver = new IntersectionObserver(([entry]) => {
    beyondActions.value = !!entry && !entry.isIntersecting && entry.boundingClientRect.bottom <= 0
  })
  actionObserver.observe(overview.value)
})
onBeforeUnmount(() => actionObserver?.disconnect())
const title = computed(() => titleOf(boat, locale.value))
const intro = computed(() => paragraphsOf(boat, locale.value))
const question = questions[boat.id]
const note = computed(() => buyingNote(boat, locale.value))
const related = suggestions(boat)
const guides = forBoat(boat)
const series = isSeries(boat)
const inquiry = computed(() => ({ path: localePath('/rfq'), query: { product: boat.id } }))
const facts = computed(() =>
  [
    { label: t('lengthLabel'), value: lengthOf(boat, unit.value) },
    { label: t(widthKind(boat)), value: beamOf(boat, unit.value) },
    { label: t('boatMaterial'), value: materialOf(boat, locale.value) },
  ].filter((f) => f.value),
)
const rows = computed(() => {
  const specs = boat.parameters.specs || []
  const speed = boat.parameters.speed
  const statedSpeed =
    !series &&
    speed != null &&
    !findSpec(boat, 'Max speed', 'Design speed', 'Maximum speed', 'Top speed')
      ? speed + ' kn'
      : ''
  const propulsion = tr(drives[boat.parameters.power || ''])
  return [
    { key: t('boatOverall'), value: boat.parameters.length ? boat.parameters.length + ' m' : '' },
    { key: t('boatMaterial'), value: materialOf(boat, locale.value) },
    { key: t('boatPower'), value: propulsion },
    { key: t(boat.id.startsWith('haifa-') ? 'boatDesignSpeed' : 'boatSpeed'), value: statedSpeed },
    ...specs.map((spec) => ({
      key: localValue(spec.key, locale.value),
      value: localValue(spec.value, locale.value),
    })),
  ].filter((s) => s.value)
})
const root = publicRoot(useRuntimeConfig().public.siteUrl)
const path = '/products/' + boat.slug
const url = (p: string) => absoluteUrl(root, locale.value, p)
const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': series ? 'CollectionPage' : 'Product',
      name: title.value,
      url: url(path),
      description: summaryOf(boat, locale.value),
      image: galleryOf(boat).map((path) => root + path),
      ...(series
        ? {}
        : {
            model: referenceCode(boat),
            category: tr(typeOfBoat(boat)),
            additionalProperty: rows.value.map((row) => ({
              '@type': 'PropertyValue',
              name: row.key,
              value: row.value,
            })),
          }),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        [t('siteNavHome'), '/'],
        [t('boatIndex'), '/products'],
        [title.value, path],
      ].map(([name, href], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: url(href!),
      })),
    },
  ],
}))
useYachtSeo({
  title: () => title.value + ' | KAUP YACHT',
  description: () => summaryOf(boat, locale.value),
  image: coverOf(boat),
  path,
  index: reviewedModels.has(boat.id),
  jsonLd,
})
</script>
<template>
  <div class="container boat-page">
    <nav class="ia-breadcrumbs" :aria-label="t('breadcrumbNavigation')">
      <NuxtLink :to="localePath('/')">{{ t('siteNavHome') }}</NuxtLink> /
      <NuxtLink :to="backToResults(slug)">{{
        t(last?.slug === slug ? 'returnToResults' : 'boatIndex')
      }}</NuxtLink>
      /
      <span aria-current="page">{{ referenceCode(boat) }}</span>
    </nav>
    <div id="photos" ref="overview" class="focus-boat">
      <BoatGallery :boat="boat" />
      <section class="sales">
        <div class="eyebrow">{{ tr(typeOfBoat(boat)) }}</div>
        <h1>{{ title }}</h1>
        <p class="intro">{{ intro[0] }}</p>
        <div v-if="facts.length" class="measurements">
          <dl>
            <div v-for="fact in facts" :key="fact.label">
              <dt>{{ fact.label }}</dt>
              <dd>{{ fact.value }}</dd>
            </div>
          </dl>
          <UnitSwitch v-if="boat.parameters.length" />
        </div>
        <p v-if="series" class="scope">{{ t('seriesNote') }}</p>
        <div class="purchase">
          <NuxtLink class="button" :to="inquiry"
            >{{ t('rfqCta') }} <UIcon name="i-lucide-arrow-up-right" aria-hidden="true"
          /></NuxtLink>
          <SaveBoat :product="boat" />
        </div>
        <p class="reassure">{{ t('rfqNoAccount') }} {{ t('quoteIncludes') }}</p>
        <NuxtLink v-if="isSaved(boat.id)" :to="localePath('/shortlist')" class="text-link"
          >{{ t('seeList') }} ({{ items.length }}) →</NuxtLink
        >
        <div class="spec-tools no-print">
          <a href="#specifications">{{ t('viewSpecs') }} ↓</a>
          <ShareActions :url="url(path)" :title="title" />
        </div>
      </section>
    </div>
    <div class="dock-place container no-print">
      <nav v-show="beyondActions" class="model-dock" :aria-label="t('modelActions')">
        <a href="#photos" class="model-id" :title="title">
          <img :src="coverOf(boat)" alt="" v-bind="mediaSize(coverOf(boat), '68px')" />
          <strong>{{ referenceCode(boat) }}</strong>
          {{ t('backPhotos') }} ↑
        </a>
        <a href="#specifications">{{ t('viewSpecs') }}</a>
        <a v-if="related.length" class="dock-related" href="#related">{{ t('similarModels') }}</a>
        <NuxtLink v-if="isSaved(boat.id)" :to="localePath('/shortlist')"
          >{{ t('shortlist') }} ({{ items.length }})</NuxtLink
        >
        <SaveBoat v-else :product="boat" />
        <NuxtLink class="button" :aria-label="t('rfqCta') + ' · ' + title" :to="inquiry"
          >{{ t('rfqCta') }} ↗</NuxtLink
        >
      </nav>
    </div>
    <div class="boat-detail">
      <div class="boat-sheet">
        <section v-if="intro.length > 1 || question" class="panel">
          <h2>{{ t('boatOverview') }}</h2>
          <p v-for="para in intro.slice(1)" :key="para">{{ para }}</p>
          <div v-if="question" class="inquiry-example">
            <h3>{{ t('requestProof') }}</h3>
            <p>{{ tr(question) }}</p>
            <NuxtLink
              class="text-link"
              :to="{ path: localePath('/rfq'), query: { product: boat.id, ask: 'details' } }"
              >{{ t('prefillQuestion') }} ↗</NuxtLink
            >
          </div>
        </section>
        <section id="specifications" class="panel">
          <h2>{{ t('boatData') }}</h2>
          <table>
            <caption class="sr-only">
              {{
                title
              }}
              ·
              {{
                t('boatData')
              }}
            </caption>
            <tbody>
              <tr v-for="row in rows" :key="row.key">
                <th scope="row">{{ row.key }}</th>
                <td>
                  <span
                    v-if="unit === 'ft' && /^\d+(?:\.\d+)?\s*m$/.test(row.value)"
                    class="imperial"
                    >{{ dimension(Number.parseFloat(row.value), 'ft') }} ·
                  </span>
                  {{ row.value }}
                </td>
              </tr>
            </tbody>
          </table>
          <p class="scope">
            {{ t('sourceYard') }} · {{ referenceCode(boat) }}. {{ t('referenceNotice') }}
          </p>
          <p v-if="photoHold.has(boat.id)" class="scope">{{ t('photoHoldNote') }}</p>
        </section>
      </div>
      <aside>
        <section v-if="note" class="panel buying-note">
          <div class="eyebrow">{{ t('selectionTip') }}</div>
          <h2>{{ note.question }}</h2>
          <p>{{ note.answer }}</p>
        </section>
        <section class="panel guide-list">
          <h2>{{ t('guideLinks') }}</h2>
          <NuxtLink v-for="g in guides" :key="g.slug" :to="localePath('/knowledge/' + g.slug)"
            >{{ tr(g.title) }} <span aria-hidden="true">→</span></NuxtLink
          >
        </section>
      </aside>
    </div>
    <div class="buy-mobile no-print">
      <SaveBoat v-if="!isSaved(boat.id)" :product="boat" />
      <NuxtLink v-else :to="localePath('/shortlist')"
        ><UIcon name="i-lucide-bookmark-check" aria-hidden="true" />{{ t('shortlist') }} ({{
          items.length
        }})</NuxtLink
      >
      <NuxtLink class="button" :to="inquiry">{{ t('rfqCta') }} ↗</NuxtLink>
    </div>
    <section v-if="related.length" id="related" class="recommend">
      <SectionHead :title="t('similarModels')"
        ><NuxtLink class="text-link" :to="localePath('/products')"
          >{{ t('boatIndex') }} →</NuxtLink
        ></SectionHead
      >
      <div class="product-grid decks">
        <ProductCard v-for="p in related" :key="p.id" preview :product="p" />
      </div>
    </section>
  </div>
</template>
<style scoped>
.spec-tools {
  display: flex;
  gap: 0 20px;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 10px;
}
.spec-tools a {
  font-size: 14px;
  color: var(--ocean);
  font-weight: 600;
  display: flex;
  align-items: center;
  min-height: 44px;
}
@media print {
  .boat-page .ia-breadcrumbs,
  .boat-page .sales .purchase,
  .reassure,
  .sales .text-link,
  .recommend,
  .boat-page aside,
  .inquiry-example a,
  .no-print {
    display: none !important;
  }
  .boat-page .boat-detail,
  .boat-page .boat-sheet {
    display: block;
  }
  .boat-page .panel {
    box-shadow: none;
    break-inside: auto;
    padding: 10px;
  }
  .boat-page .focus-boat {
    display: block;
  }
  .boat-page .sales h1 {
    font-size: 22pt;
  }
  .boat-page tr,
  .boat-page .inquiry-example {
    break-inside: avoid;
  }
  .boat-page :deep(.film),
  .boat-page :deep(.gallery-nav),
  .boat-page :deep(.zoom-mark),
  .boat-page :deep(.unit-switch) {
    display: none;
  }
  .boat-page :deep(.image-stage) {
    max-width: 10cm;
    margin: 0 auto;
  }
}
.boat-page {
  padding-bottom: 58px;
}
.boat-page > .ia-breadcrumbs {
  display: flex;
  padding: 23px 0;
}
.focus-boat,
.boat-detail {
  display: grid;
  gap: clamp(24px, 3.5vw, 54px);
  grid-template-columns: minmax(0, 1.42fr) minmax(0, 1fr);
  align-items: start;
}
.sales {
  padding-top: 6px;
}
.sales h1 {
  font-size: clamp(29px, 2.65vw, 41px);
  font-weight: 650;
  line-height: 1.16;
  letter-spacing: -0.033em;
  margin: 13px 0 18px;
  overflow-wrap: anywhere;
}
.sales h1:lang(zh) {
  letter-spacing: 0;
  line-height: 1.32;
}
.intro,
.boat-sheet p {
  font-size: 16px;
  line-height: 1.75;
  color: #365264;
}
.measurements {
  border-block: 1px solid #d1dfe5;
  padding: 17px 0;
  margin: 20px 0;
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}
.measurements dl {
  flex: 1;
  display: flex;
  gap: 10px 18px;
  flex-wrap: wrap;
  align-items: baseline;
}
.measurements dt,
.scope,
.reassure {
  font-size: 13px;
  line-height: 1.6;
  color: #4a6576;
}
.measurements dd {
  font-size: 17px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
  font-weight: 650;
}
.purchase {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
}
.purchase .button {
  flex: 1;
  gap: 15px;
}
.boat-detail {
  grid-template-columns: minmax(0, 1fr) minmax(265px, 30%);
  margin: 38px 0 18px;
  gap: 26px;
}
.boat-detail .panel {
  border-radius: 7px;
  margin: 0 0 22px;
  padding: clamp(20px, 2vw, 32px);
}
.boat-detail h2 {
  font-size: 22px;
  line-height: 1.35;
  font-weight: 630;
  margin: 0 0 14px;
  border: none;
  padding: 0;
}
.boat-sheet .scope {
  font-size: 14px;
  line-height: 1.6;
  margin-top: 18px;
}
.inquiry-example {
  border-left: 3px solid #087a7b;
  background: #eff6f6;
  padding: 16px 19px;
}
.inquiry-example h3 {
  font-size: 16px;
  font-weight: 650;
  margin: 0 0 7px;
}
.inquiry-example p {
  margin-bottom: 7px;
}
table {
  width: 100%;
  border-collapse: collapse;
  line-height: 1.6;
}
th,
td {
  text-align: left;
  padding: 13px 15px;
  border-bottom: 1px solid #d9e3e8;
  vertical-align: top;
  overflow-wrap: anywhere;
}
th {
  font-size: 14px;
  background: #f4f8f9;
  width: 34%;
  font-weight: 550;
  color: #365265;
}
td {
  font-size: 15px;
  font-variant-numeric: tabular-nums;
}
.boat-detail .buying-note {
  background: #e7f2f2;
  border: none;
  border-top: 3px solid #00777e;
}
.buying-note .eyebrow {
  font-size: 11px;
  letter-spacing: 0.15em;
  color: #006268;
  margin-bottom: 9px;
}
.boat-detail .buying-note h2 {
  font-size: 19px;
  margin-bottom: 10px;
}
.buying-note p {
  color: #284959;
  line-height: 1.7;
  font-size: 15px;
  margin: 0;
}
.imperial {
  font-weight: 620;
  color: var(--ocean);
}
.guide-list a {
  display: block;
  padding: 13px 0;
  font-size: 15px;
  font-weight: 520;
  border-top: 1px solid #d9e3e8;
}
.guide-list a:hover {
  text-decoration: underline;
  color: var(--ocean);
}
.guide-list a span {
  color: #006e71;
}
.dock-place {
  position: fixed;
  z-index: 15;
  inset: 0 0 auto;
  height: 0;
  pointer-events: none;
}
.model-dock {
  pointer-events: auto;
  display: flex;
  gap: clamp(14px, 2.1vw, 34px);
  align-items: center;
  background: white;
  box-shadow: 0 8px 22px #0d253615;
  padding: 10px 18px;
  border: 1px solid var(--line);
  border-radius: 0 0 7px 7px;
}
.model-dock a:not(.button),
.buy-mobile > a:not(.button) {
  font-size: 14px;
  font-weight: 620;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ocean);
}
.model-dock a:not(.button):hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.model-dock .model-id {
  margin-right: auto;
  white-space: nowrap;
}
.model-id img {
  width: 68px;
  height: 44px;
  object-fit: cover;
  border-radius: 3px;
}
.model-dock strong {
  font-size: 16px;
  color: var(--navy);
  margin-right: 7px;
}
.model-dock .button {
  padding: 11px 17px;
  min-height: 44px;
  font-size: 14px;
  white-space: nowrap;
}
@media (min-width: 701px) {
  #specifications,
  #related {
    scroll-margin-top: 84px;
  }
  #photos {
    scroll-margin-top: 14px;
  }
}
@media (max-width: 940px) {
  .model-dock .dock-related {
    display: none;
  }
  .model-id img {
    display: none;
  }
}
@media (max-width: 700px) {
  .dock-place {
    display: none;
  }
  .buy-mobile :deep(.save-wrap p) {
    inset: auto auto calc(100% + 6px) 0;
  }
}
@media (max-width: 365px) {
  .boat-page .buy-mobile .button {
    font-size: 13px;
    padding-inline: 9px;
  }
  .boat-page .buy-mobile .iconify {
    display: none;
  }
}
.buy-mobile {
  display: none;
}
@media (max-width: 960px) {
  .focus-boat,
  .boat-detail {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .boat-detail {
    gap: 0;
  }
  .boat-detail aside {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
}
@media (max-width: 700px) {
  .boat-page {
    padding-bottom: 30px;
  }
  .boat-page > .ia-breadcrumbs {
    padding: 14px 0;
  }
  .sales {
    padding: 0;
  }
  .sales h1 {
    font-size: 26px;
    margin: 8px 0 12px;
  }
  .intro,
  .boat-sheet p {
    font-size: 15px;
  }
  .measurements dd {
    font-size: 15px;
  }
  .measurements dl {
    gap: 10px 15px;
  }
  .boat-detail {
    margin-top: 24px;
  }
  .boat-detail aside {
    display: block;
  }
  .boat-detail h2 {
    font-size: 19px;
  }
  .boat-detail .panel {
    padding: 18px;
  }
  th,
  td {
    font-size: 14px;
    padding: 10px 9px;
  }
  .inquiry-example {
    padding: 12px;
  }
  .purchase {
    display: none;
  }
  .reassure {
    margin-top: 14px;
  }
  .buy-mobile {
    display: flex;
    align-items: center;
    gap: 12px;
    justify-content: space-between;
    position: sticky;
    z-index: 18;
    bottom: 0;
    margin: 24px -4vw 0;
    background: white;
    padding: 11px 5vw calc(11px + env(safe-area-inset-bottom));
    box-shadow: 0 -3px 18px #0c304417;
  }
  .buy-mobile > a:first-child {
    font-size: 14px;
    font-weight: 600;
  }
  .buy-mobile .button {
    padding: 11px 16px;
    flex: 1;
    min-height: 46px;
  }
  :global(html:has(.buy-mobile)) {
    scroll-padding-bottom: 84px;
  }
}
@media print {
  .boat-detail {
    display: block;
  }
  .recommend,
  .guide-list {
    display: none;
  }
}
</style>
