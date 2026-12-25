<script setup lang="ts">
import { mediaSize } from '~/utils/mediaSize'
import { categories } from '#shared/data/taxonomy'
import { knowledgeTopics } from '#shared/data/knowledge'
import { DEFAULT_SITE_URL, absoluteUrl } from '#shared/utils/seo'

import {
  boatFor,
  coverOf,
  fleet,
  roleOf,
  boatTypes,
  referenceCode,
  titleOf,
  lengthOf,
} from '#shared/utils/fleet'

const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
// A buyer chooses a use case. Nothing changes on a timer, and only the
// selected photograph is requested by the browser.
const features = [
  {
    id: 'overview',
    model: '',
    title: 'heroTitle',
    description: 'heroLead',
    guide: 's60-s90-berth-planning',
    label: 'featureTitle',
    role: '',
    action: 'browse',
  },
  {
    id: 'port',
    model: 'grandsea-hd-190a',
    title: 'portHero',
    description: 'portSummary',
    guide: 'port-workboat-selection',
    label: 'portReading',
    role: 'workboat',
    action: 'portBrowse',
  },
  {
    id: 'guests',
    model: 'grandsea-hd-2400',
    title: 'guestHero',
    description: 'guestSummary',
    guide: 'passenger-boat-seats-and-crew',
    label: 'guestReading',
    role: 'passenger',
    action: 'guestBrowse',
  },
] as const
const { featureIndex: activeFeature, type: selectedTypes } = useHomeSelection()
const inquiryLink = useInquiryLink()
const feature = computed(() => features[activeFeature.value]!)
const { unit } = useSelection()
const featuredBoat = computed(() => boatFor(feature.value.model))
const featureImage = computed(() =>
  featuredBoat.value ? coverOf(featuredBoat.value) : '/images/scenes/hero.webp',
)
const featureQuery = computed(() => (feature.value.role ? { subcategory: feature.value.role } : {}))
const roles = boatTypes.map((t) => t.id)
watch(selectedTypes, (type) => {
  if (feature.value.role && feature.value.role !== type) activeFeature.value = 0
})
function showFeature(index: number) {
  activeFeature.value = index
  selectedTypes.value = feature.value.role
}
const priority = [
  'ow-s90',
  'grandsea-hd-190a',
  'haifa-qw620',
  'xigang-115',
  'grandsea-hd-f40b',
  'grandsea-hd-2400',
]
const picks = computed(() => {
  if (!selectedTypes.value)
    return priority.map((id) => fleet.find((p) => p.id === id)).filter((p) => !!p)
  return fleet.filter((p) => roleOf(p) === selectedTypes.value).slice(0, 6)
})
const catalogue = computed(() => ({
  path: localePath('/products'),
  query: selectedTypes.value ? { subcategory: selectedTypes.value } : {},
}))
const topics = computed(() =>
  [18, 17, 8].map((order) => knowledgeTopics.find((k) => k.order === order)).filter((k) => !!k),
)
const siteUrl = String(useRuntimeConfig().public.siteUrl || DEFAULT_SITE_URL).replace(/\/$/, '')
const seoTitle = computed(() =>
  locale.value === 'zh'
    ? '御海行 KAUP YACHT｜游艇、渔船与工作船采购'
    : 'Yachts, fishing boats & workboats from China | KAUP YACHT',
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
    <section
      class="hero passage"
      :data-use="feature.id"
      :class="{ 'with-model': featuredBoat }"
      aria-labelledby="home-heading"
    >
      <img
        v-if="!featuredBoat"
        :key="feature.id"
        v-bind="mediaSize(featureImage, '(max-width:900px) max(100vw, 560px), 78vw')"
        fetchpriority="high"
        class="hero-art"
        :src="featureImage"
        alt=""
      />
      <div class="container">
        <div id="home-feature" class="hero-copy" aria-live="polite" aria-atomic="true">
          <svg
            class="plot"
            aria-hidden="true"
            viewBox="0 0 600 600"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="300" cy="300" r="288" stroke-width="10" stroke-dasharray="1 9.053" />
            <circle cx="300" cy="300" r="276" />
            <circle cx="300" cy="300" r="240" />
            <path d="M0 300H600M300 0V600M90 510 510 90M90 90 510 510" />
          </svg>
          <div class="eyebrow">{{ t('heroNote') }}</div>
          <h1 id="home-heading">{{ t(feature.title) }}</h1>
          <p>{{ t(feature.description) }}</p>
          <div class="hero-actions">
            <NuxtLink class="button" :to="{ path: localePath('/products'), query: featureQuery }">
              {{ t(feature.action) }} →
            </NuxtLink>
            <NuxtLink class="button secondary" :to="inquiryLink">
              {{ t('generalRfq') }}
            </NuxtLink>
          </div>
        </div>
        <NuxtLink
          v-if="featuredBoat"
          :key="feature.id"
          class="showcase"
          :to="localePath('/products/' + featuredBoat.slug)"
          :title="titleOf(featuredBoat, locale)"
        >
          <img
            class="hero-art"
            v-bind="mediaSize(featureImage, '(max-width: 900px) 100vw, 50vw')"
            :src="featureImage"
            alt=""
          />
          <div class="boat-caption">
            <strong>{{ referenceCode(featuredBoat) }}</strong>
            <span v-if="lengthOf(featuredBoat, unit)" class="length">{{
              lengthOf(featuredBoat, unit)
            }}</span>
            <span class="boat-link">{{ t('viewBoat') }} ↗</span>
          </div>
        </NuxtLink>
        <div class="hero-topics" role="group" :aria-label="t('featureSwitcher')">
          <button
            v-for="(section, i) in features"
            :key="section.id"
            type="button"
            :aria-pressed="activeFeature === i"
            aria-controls="home-feature"
            @click="showFeature(i)"
          >
            {{ t('feature_' + section.id) }}
          </button>
        </div>
        <NuxtLink class="case-note" :to="localePath('/knowledge/' + feature.guide)">
          <span>{{ t('featureLabel') }} </span>
          <strong>{{ t(feature.label) }} &nbsp; ↗</strong>
        </NuxtLink>
      </div>
    </section>

    <BoatFinder />
    <section class="section container home-picks">
      <SectionHead
        :eyebrow="t('fleetKicker')"
        :title="t('featuredBoats')"
        :description="t('compareHint')"
      >
        <NuxtLink class="text-link" :to="catalogue"
          >{{ selectedTypes ? t('viewType') : t('allBoats') }} ({{
            selectedTypes ? fleet.filter((b) => roleOf(b) === selectedTypes).length : fleet.length
          }}) →</NuxtLink
        ></SectionHead
      >
      <label class="mobile-type">
        <span>{{ t('categoryBoat') }}</span>
        <select v-model="selectedTypes">
          <option v-for="key in ['', ...roles]" :key="key" :value="key">
            {{ t('pick_' + (key || 'allBoats')) }}
          </option>
        </select>
      </label>
      <div role="group" class="mission" :aria-label="t('productRoles')">
        <button
          v-for="key in ['', ...roles]"
          :key="key"
          type="button"
          :aria-pressed="selectedTypes === key"
          @click="selectedTypes = key"
        >
          {{ t('pick_' + (key || 'allBoats')) }}
        </button>
      </div>
      <div class="product-grid decks" aria-live="polite">
        <ProductCard
          v-for="(boat, index) in picks"
          :key="boat.id"
          :product="boat"
          :preview="index > 0"
        />
      </div>
      <NuxtLink class="more-picks" :to="catalogue"
        >{{ selectedTypes ? t('viewType') : t('allBoats') }} ({{
          selectedTypes ? fleet.filter((b) => roleOf(b) === selectedTypes).length : fleet.length
        }}) <UIcon name="i-lucide-arrow-right" aria-hidden="true"
      /></NuxtLink>
    </section>
    <section class="section container">
      <SectionHead :eyebrow="'KAUP YACHT / ' + t('siteNavKnowledge')" :title="t('useGuides')">
        <NuxtLink class="text-link" :to="localePath('/knowledge')"
          >{{ t('homeAllGuides') }} ({{ knowledgeTopics.length }}) →</NuxtLink
        ></SectionHead
      >
      <div class="ia-grid ia-grid-3">
        <KnowledgeCard v-for="topic in topics" :key="topic.slug" :topic="topic" />
      </div>
    </section>
    <MarineDigest />
    <section class="supply-home container">
      <div>
        <h2>{{ t('allSupplies') }}</h2>
        <p>{{ t('servicesBody') }}</p>
      </div>
      <NuxtLink
        v-for="c in categories.slice(1)"
        :key="c.slug"
        :to="localePath('/categories/' + c.slug)"
      >
        <img :src="c.image" v-bind="mediaSize(c.image, '84px')" loading="lazy" alt="" /><span
          >{{ tr(c.name) }} ↗</span
        ></NuxtLink
      >
    </section>
    <div class="container"><QuoteBand /></div>
  </div>
</template>
<style scoped>
.passage .container {
  position: relative;
}
.passage .hero-copy {
  padding-block: 52px 112px;
}
.passage .hero-art {
  animation: reveal 0.48s ease-out;
}
@keyframes reveal {
  from {
    opacity: 0.35;
  }
  to {
    opacity: 1;
  }
}
.passage .hero-copy h1 {
  text-wrap: balance;
}
.hero-topics {
  position: absolute;
  z-index: 3;
  left: 36px;
  bottom: 26px;
  display: flex;
  gap: clamp(18px, 2.8vw, 42px);
}
.hero.passage .case-note {
  z-index: 3;
}
@media (min-width: 901px) {
  .hero.passage .case-note {
    right: 36px;
    padding-right: 0;
    max-width: 42%;
  }
}
@media (min-width: 901px) and (max-width: 1000px) {
  .hero-topics {
    left: 24px;
  }
  .hero.passage .case-note {
    right: 24px;
  }
}
.hero-topics button {
  position: relative;
  min-height: 46px;
  border: 0;
  border-bottom: 2px solid #b8d6e258;
  padding: 0 4px;
  color: #daedf2;
  font-size: 14px;
  font-weight: 550;
  background: none;
  text-shadow: 0 1px 8px #011824;
}
.hero-topics button[aria-pressed='true'] {
  border-color: #f2854e;
  color: white;
}
.hero-topics button:hover {
  color: white;
  border-color: white;
}
.hero.passage::after {
  background:
    linear-gradient(90deg, #061e30 16%, #061e30f5 27%, #061e30b5 42%, #061e3010 69%),
    linear-gradient(0deg, #031724eb, transparent 34%);
}
@media (max-width: 900px) {
  .hero.passage .hero-copy {
    padding: 34px 0 0;
    max-width: 512px;
  }
  .hero.passage {
    --picture-height: max(clamp(226px, 68vw, 350px), calc(48.65vw + 41px));
  }
  .hero.passage .container {
    min-height: clamp(543px, 79vw, 630px);
    padding-bottom: calc(var(--picture-height) + 6px);
  }
  .passage .hero-copy h1 {
    white-space: pre-line;
  }
  .hero-topics {
    inset: auto 6vw 13px;
    gap: 0;
    justify-content: flex-start;
  }
  .hero-topics button {
    flex: 1;
    min-height: 44px;
    font-size: 13px;
    padding: 0 2px;
    white-space: nowrap;
  }
  .hero.passage .case-note {
    bottom: 78px;
    left: 6vw;
    margin-right: 8vw;
    max-width: 86%;
  }
  .hero.passage .case-note span {
    letter-spacing: 0.12em;
  }
  .hero.passage::after {
    background: linear-gradient(
      to top,
      #031827 0,
      #031827 73px,
      #031827bf 108px,
      transparent 155px
    );
  }
  .hero.passage .hero-art {
    height: var(--picture-height);
    bottom: 74px;
    object-position: center 53%;
    mask-image: linear-gradient(
      to bottom,
      transparent,
      #0009 20%,
      black 38%,
      black 89%,
      transparent
    );
  }
  .hero.passage .case-note {
    text-shadow: 0 1px 6px #041e30;
  }
  .hero.passage .hero-copy p {
    text-wrap: pretty;
  }
  .hero.passage .hero-actions {
    gap: 8px;
  }
  .hero.passage .hero-actions .button {
    font-size: 14px;
    padding-inline: 13px;
    gap: 4px;
  }
  .hero.passage .hero-actions .secondary {
    padding-inline: 6px;
  }
  .hero.passage .hero-actions .secondary:after {
    margin-left: 2px;
  }
}
@media (max-width: 370px) {
  .hero.passage .eyebrow {
    font-size: 10px;
    letter-spacing: 0.12em;
    gap: 11px;
  }
  .hero.passage .hero-copy h1:lang(en) {
    font-size: 29px;
  }
  .hero.passage .hero-actions .button {
    font-size: 13px;
    padding-inline: 8px;
  }
  .hero-topics button {
    font-size: 12px;
  }
  .hero.passage .hero-copy p {
    font-size: 14px;
  }
  .hero.passage .container {
    min-height: 529px;
  }
  .hero.passage .hero-copy {
    padding-top: 27px;
  }
}
.hero.passage.with-model::after {
  background:
    radial-gradient(ellipse at 85% 25%, #155563 0%, transparent 62%),
    linear-gradient(135deg, #071f31, #061927);
}
.showcase {
  position: relative;
  z-index: 1;
  align-self: center;
  margin: 46px 0 106px 16px;
  display: block;
  color: #e1f1f4;
}
.hero.passage .showcase .hero-art {
  position: static;
  display: block;
  mask-image: none;
  opacity: 1;
  height: auto;
  width: 100%;
  border-radius: 6px;
}
.boat-caption {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 11px 0;
  line-height: 22px;
  font-size: 14px;
}
.boat-caption strong {
  font-weight: 650;
}
.boat-caption span {
  color: #c4dade;
}
.boat-caption .length {
  padding-left: 10px;
  border-left: 1px solid #6d8993;
}
.boat-caption .boat-link {
  margin-left: auto;
  color: white;
}
.showcase:hover .boat-link {
  text-decoration: underline;
}
@media (min-width: 901px) {
  .hero.passage.with-model .case-note {
    left: calc(50% + 16px);
    width: fit-content;
    right: auto;
    bottom: 28px;
  }
}
@media (max-width: 900px) {
  .hero.passage.with-model::after {
    background: linear-gradient(to bottom, #071f31, #072233 60%, #031827 100%);
  }
  .hero.passage .showcase {
    position: absolute;
    width: 100%;
    margin: auto;
    inset: auto 0 112px;
    aspect-ratio: 516 / 251;
  }
  .hero.passage .showcase .hero-art {
    border-radius: 0;
    mask-image: linear-gradient(transparent, black 26%, black 70%, transparent 100%);
  }
  .boat-caption {
    position: absolute;
    bottom: 0;
    right: 6vw;
    font-size: 12px;
    gap: 5px;
    padding: 12px 0;
    text-shadow: 0 1px 5px #031424;
  }
  .boat-caption .length {
    display: none;
  }
  .boat-caption .boat-link {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .boat-caption strong {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 3px 9px;
    background: #042239eb;
    border-radius: 3px;
  }
  .boat-caption strong::after {
    content: '↗';
  }
}
@media (min-width: 561px) and (max-width: 900px) {
  .hero.passage .showcase .hero-art {
    mask-image: linear-gradient(transparent, black 30%, black 74%, transparent);
  }
}
@media (prefers-reduced-motion: reduce) {
  .passage .hero-art {
    animation: none;
  }
}
.passage h1 {
  white-space: pre-line;
  line-height: 1.11;
  font-weight: 590;
}
.passage h1:lang(zh) {
  line-height: 1.2;
  letter-spacing: 0.01em;
}
.passage .hero-copy {
  max-width: 615px;
}
.passage .hero-copy p {
  max-width: 475px;
  font-size: 17px;
}
.passage .hero-actions .button:not(.secondary) {
  background: #b94411;
}
.passage .hero-actions .button:is(:hover, :focus-visible, :active) {
  background: #00676c;
  color: #fff;
}
.section {
  padding-block: clamp(42px, 5.8vw, 80px);
}
.home-picks {
  border: none;
}
.mobile-type {
  display: none;
}
@media (max-width: 960px) {
  .home-picks .mission {
    display: none;
  }
  .mobile-type {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: space-between;
    margin: 0 0 20px;
    border-block: 1px solid var(--line);
    padding: 6px 0;
    color: #405a6e;
    font-size: 14px;
  }
  .mobile-type select {
    min-width: 0;
    max-width: 76%;
    min-height: 44px;
    font-size: 16px;
    background: transparent;
    color: var(--ocean);
    font-weight: 600;
    text-align-last: end;
    padding: 0 4px;
  }
}
.mission {
  display: flex;
  align-items: center;
  gap: clamp(15px, 2vw, 32px);
  margin: 0 0 24px;
  overflow-x: auto;
  scrollbar-width: thin;
  border-bottom: 1px solid #cddce3;
}
.mission button {
  padding: 0 0 11px;
  min-height: 44px;
  white-space: nowrap;
  border-bottom: 3px solid transparent;
  font-weight: 580;
  color: #465f72;
  font-size: 15px;
}
.mission button[aria-pressed='true'] {
  border-color: var(--ocean);
  color: var(--ocean);
}
.supply-home h2 {
  font-size: clamp(27px, 2.6vw, 40px);
  line-height: 1.2;
  font-weight: 620;
  margin: 12px 0 16px;
  letter-spacing: -0.025em;
}
.supply-home {
  display: grid;
  grid-template-columns: 1.25fr repeat(3, 1fr);
  align-items: center;
  gap: 20px;
  border-top: 1px solid var(--line);
  padding-block: 48px;
}
.supply-home h2 {
  font-size: 23px;
  margin-top: 0;
}
.supply-home p {
  font-size: 14px;
  color: var(--muted);
  max-width: 320px;
  margin: 0;
}
.supply-home a {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #15374e;
  font-weight: 650;
}
.supply-home a:hover {
  color: var(--ocean);
}
.supply-home img {
  width: 74px;
  height: 74px;
  object-fit: cover;
  border-radius: 4px;
}
@media (min-width: 901px) {
  .passage .container {
    min-height: clamp(480px, 39vw, 630px);
  }
  .passage .hero-copy h1:lang(en) {
    font-size: clamp(43px, 4.05vw, 62px);
  }
}
@media (max-width: 930px) {
  .supply-home {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 900px) {
  .passage .hero-copy p {
    max-width: 470px;
    font-size: 15px;
  }
  .passage h1:lang(en) {
    font-size: clamp(30px, 8vw, 45px);
  }
}
@media (max-width: 700px) {
  .supply-home {
    grid-template-columns: 1fr;
    gap: 16px;
    padding-block: 28px;
  }
  .supply-home img {
    width: 70px;
    height: 50px;
  }
  .case-note strong {
    font-size: 14px;
  }
  .supply-home p {
    max-width: none;
  }
  .mission button {
    font-size: 14px;
  }
}
.more-picks {
  display: none;
}
@media (max-width: 600px) {
  .home-picks .more-picks {
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    color: #0c3a4f;
    border: 1px solid #adbfca;
    font-weight: 650;
    min-height: 48px;
    border-radius: 5px;
    font-size: 15px;
  }
}
</style>
