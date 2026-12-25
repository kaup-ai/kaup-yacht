<script setup lang="ts">
import type { Briefing, Show } from '#shared/types/catalog'
import { issueDate, exhibitions, news } from '#shared/data/editorial'
import { storyPath, printDate } from '#shared/utils/publications'
import { publicRoot, absoluteUrl } from '#shared/utils/seo'
import { knowledgeTopics } from '#shared/data/knowledge'
const { entry } = defineProps<{ entry: Briefing | Show }>()
const show = 'end' in entry ? entry : undefined
const report = 'report' in entry ? entry : undefined
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const { status } = useShowCalendar()
const guide = knowledgeTopics.find((k) => k.slug === entry.guide)!
const sibling = show
  ? news.find((n) => n.show === show.slug)
  : exhibitions.find((evt) => evt.slug === report?.show)
const inquiry = useInquiryLink()
const section = show ? '/exhibitions' : '/news'
const sectionName = show ? 'navShows' : 'navNews'
const root = publicRoot(useRuntimeConfig().public.siteUrl)
const absolute = (p: string) => absoluteUrl(root, locale.value, p)
const path = storyPath(entry)
const canonical = computed(() => absolute(path))
const schema = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      name: tr(entry.title),
      url: canonical.value,
      description: tr(entry.summary),
      image: root + entry.image,
      ...(show
        ? {
            '@type': 'Event',
            startDate: show.date,
            endDate: show.end,
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            location: {
              '@type': 'Place',
              name: tr(show.location),
              address: {
                '@type': 'PostalAddress',
                addressLocality: show.address,
                addressCountry: show.country,
              },
            },
            sameAs: show.source,
          }
        : {
            '@type': 'NewsArticle',
            headline: tr(entry.title),
            datePublished: issueDate,
            dateModified: issueDate,
            mainEntityOfPage: canonical.value,
            inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en',
            author: { '@type': 'Organization', name: 'KAUP YACHT', url: absolute('/about') },
            publisher: { '@type': 'Organization', name: 'KAUP YACHT', url: root },
            citation: entry.source,
            articleSection: tr(report?.topic),
          }),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t('siteNavHome'), item: absolute('/') },
        { '@type': 'ListItem', position: 2, name: t(sectionName), item: absolute(section) },
        { '@type': 'ListItem', position: 3, name: tr(entry.title), item: canonical.value },
      ],
    },
  ],
}))
useYachtSeo({
  title: () => tr(entry.title) + ' | KAUP YACHT',
  description: () => tr(entry.summary),
  index: true,
  image: entry.image,
  path,
  type: show ? 'website' : 'article',
  jsonLd: schema,
})
if (report) useHead({ meta: [{ property: 'article:published_time', content: issueDate }] })
</script>
<template>
  <div class="container publication">
    <nav class="ia-breadcrumbs" :aria-label="t('breadcrumbNavigation')">
      <NuxtLink :to="localePath('/')">{{ t('siteNavHome') }}</NuxtLink> /
      <NuxtLink :to="localePath(section)">{{ t(sectionName) }}</NuxtLink> /
      <span aria-current="page">{{ show ? tr(show.city) : tr(report?.topic) }}</span>
    </nav>
    <article>
      <header class="intro">
        <div>
          <div class="eyebrow">
            {{ show ? tr(show.focus) : entry.sourceName }} ·
            {{ printDate(entry.date, locale, show?.end) }}
          </div>
          <h1>{{ tr(entry.title) }}</h1>
          <p>{{ tr(entry.summary) }}</p>
          <div class="metadata">
            <template v-if="show">
              <strong
                ><UIcon name="i-lucide-map-pin" aria-hidden="true" />{{ tr(show.location) }}</strong
              >
              <CalendarDownload v-if="status(show) !== 'past'" :show="show" />
              <span v-else>{{ t('eventPastOne') }}</span>
            </template>
            <template v-else>
              <NuxtLink rel="author" :to="localePath('/about')">{{ t('guideBy') }}</NuxtLink>
              <time :datetime="issueDate"
                >{{ t('editionDate') }} {{ printDate(issueDate, locale) }}</time
              >
            </template>
          </div>
          <ShareActions :url="canonical" :title="tr(entry.title)" />
        </div>
        <figure>
          <img
            :src="entry.image"
            :alt="entry.image.endsWith('.svg') ? t('cargoDiagram') : ''"
            v-bind="mediaSize(entry.image, '(max-width:830px) 92vw, 500px')"
            fetchpriority="high"
          />
          <figcaption>{{ t(show ? 'eventPhoto' : 'newsPhoto') }}</figcaption>
        </figure>
      </header>
      <div class="article-body">
        <div class="narrative">
          <template v-if="report">
            <h2>{{ t('newsHighlights') }}</h2>
            <p>{{ tr(report.report) }}</p>
            <h2>{{ tr(report.heading) }}</h2>
            <p>{{ tr(report.analysis) }}</p>
          </template>
          <template v-else-if="show">
            <h2>{{ t('eventPlan') }}</h2>
            <p>{{ tr(show.plan) }}</p>
          </template>
          <h2>{{ t(show ? 'checkQuestions' : 'newsQuestions') }}</h2>
          <ol>
            <li v-for="q in entry.questions" :key="q.en">{{ tr(q) }}</li>
          </ol>
          <div class="brief">
            <p>{{ tr(entry.request) }}</p>
            <NuxtLink :to="inquiry" class="button">{{ t('useBrief') }} ↗</NuxtLink>
          </div>
        </div>
        <aside>
          <section class="source">
            <template v-if="show">
              <h2>{{ t('eventWhen') }}</h2>
              <p>
                <time :datetime="entry.date">{{ printDate(entry.date, locale, show.end) }}</time>
              </p>
              <h2>{{ t('eventWhere') }}</h2>
              <p>{{ tr(show.location) }}<br />{{ tr(show.city) }}</p>
            </template>
            <template v-else>
              <h2>{{ t('sourceTime') }}</h2>
              <p>
                <time :datetime="entry.date">{{ printDate(entry.date, locale) }}</time><br />{{
                  entry.sourceName
                }}
              </p>
            </template>
            <a class="text-link" target="_blank" :href="entry.source" rel="noopener noreferrer"
              >{{ t(show ? 'eventOfficial' : 'checkSource') }} ↗</a
            >
            <p v-if="show" class="sources-note">{{ t('eventNotice') }}</p>
          </section>
          <section class="next-steps">
            <h2>{{ t('moreGuides') }}</h2>
            <NuxtLink :to="localePath('/knowledge/' + guide.slug)"
              >{{ tr(guide.title) }} →</NuxtLink
            >
            <NuxtLink v-if="show" :to="localePath('/knowledge/boat-show-quote-checklist')">
              {{ t('showChecklist') }} →
            </NuxtLink>
            <NuxtLink v-if="sibling" :to="localePath(storyPath(sibling))"
              >{{ tr(sibling.title) }} →</NuxtLink
            >
            <NuxtLink
              :to="
                localePath(
                  entry.category === 'boats' ? '/products' : '/categories/' + entry.category,
                )
              "
              >{{ t(entry.category === 'boats' ? 'boatIndex' : 'allSupplies') }} →</NuxtLink
            >
          </section>
        </aside>
      </div>
    </article>
    <p class="print-url">{{ canonical }}</p>
    <div class="back-links no-print">
      <NuxtLink class="text-link" :to="localePath(section)"
        >← {{ t(show ? 'showsAll' : 'newsAll') }}</NuxtLink
      >
      <NuxtLink class="text-link" :to="localePath(show ? '/news' : '/exhibitions')"
        >{{ t(show ? 'navNews' : 'navShows') }} →</NuxtLink
      >
    </div>
  </div>
</template>
<style scoped>
.metadata a[rel='author'] {
  min-height: 36px;
  display: inline-flex;
  align-items: center;
}
.publication {
  padding-bottom: 32px;
}
.intro,
.article-body {
  display: grid;
  align-items: start;
  grid-template-columns: minmax(0, 1.26fr) minmax(0, 1fr);
  gap: clamp(32px, 6vw, 94px);
  padding: clamp(26px, 3vw, 46px) 0;
}
.intro {
  border-bottom: 1px solid var(--line);
  align-items: center;
  padding-top: 20px;
}
h1 {
  font-size: clamp(34px, 3.5vw, 56px);
  font-weight: 625;
  line-height: 1.12;
  letter-spacing: -0.035em;
  margin: 16px 0;
}
h1:lang(zh) {
  line-height: 1.28;
  letter-spacing: 0;
}
p,
li {
  font-size: clamp(16px, 1.14vw, 18px);
  line-height: 1.8;
  margin: 0;
  color: #304e63;
}
.intro p {
  font-size: clamp(16px, 1.27vw, 20px);
  color: #40596d;
  line-height: 1.65;
}
.metadata,
.metadata strong {
  display: flex;
  align-items: center;
  gap: 7px 20px;
  flex-wrap: wrap;
  font-size: 14px;
  color: #466175;
  font-weight: 520;
}
.metadata {
  margin: 20px 0 6px;
}
.metadata strong {
  gap: 6px;
}
.metadata a {
  color: var(--ocean);
}
figure {
  margin: 0;
  position: relative;
  overflow: hidden;
  border-radius: 6px;
}
figure img {
  width: 100%;
  height: auto;
  aspect-ratio: 1.54;
  object-fit: cover;
}
figure img[src$='.svg'] {
  aspect-ratio: 5/3;
  object-fit: contain;
  background: #0b3643;
}
figcaption {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: #0d2d42eb;
  color: white;
  font-size: 12px;
  padding: 5px 10px;
  border-radius: 3px;
}
.article-body {
  grid-template-columns: minmax(0, 740px) minmax(250px, 336px);
  justify-content: space-between;
}
h2 {
  font-weight: 620;
  font-size: clamp(22px, 2vw, 29px);
  line-height: 1.3;
  margin: 34px 0 14px;
  letter-spacing: -0.02em;
}
h2:first-child {
  margin-top: 0;
}
ol {
  list-style: decimal;
  margin: 0 0 36px;
  padding-left: 20px;
}
li {
  margin: 10px 0;
  padding-left: 7px;
}
li::marker {
  font-weight: 650;
  color: var(--ocean);
}
.brief {
  background: #e2eff0;
  border-left: 3px solid var(--ocean);
  padding: clamp(20px, 2.2vw, 32px);
}
.brief p {
  margin: 0 0 18px;
  color: var(--ink);
}
.source {
  background: white;
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 25px;
}
aside h2 {
  font-size: 18px;
  margin: 20px 0 8px;
}
aside p,
aside a {
  font-size: 15px;
  line-height: 1.6;
}
.source a {
  margin-top: 18px;
  min-height: 40px;
  display: inline-flex;
  align-items: center;
}
.sources-note {
  font-size: 13px;
  margin-top: 10px;
  color: var(--muted);
}
.next-steps {
  margin-top: 30px;
}
.next-steps a {
  display: block;
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
}
.next-steps a:hover {
  text-decoration: underline;
  color: var(--ocean);
}
.back-links {
  border-top: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 30px 0;
}
.print-url {
  display: none;
}
@media (max-width: 830px) {
  .intro,
  .article-body {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .intro {
    padding-top: 8px;
  }
  figure img {
    aspect-ratio: 2.2;
  }
  h1 {
    font-size: clamp(29px, 6vw, 42px);
  }
  .article-body {
    gap: 35px;
  }
  .metadata {
    gap: 6px 14px;
    margin-top: 12px;
  }
}
@media print {
  .publication .intro,
  .article-body {
    display: block;
  }
  .print-url {
    display: block;
    word-break: break-all;
  }
  .brief .button,
  .next-steps,
  figure,
  .ics,
  .ia-breadcrumbs {
    display: none;
  }
  .source a:after {
    content: attr(href);
    display: block;
    word-break: break-all;
  }
  h1 {
    font-size: 24pt;
  }
  .source,
  .brief {
    break-inside: avoid;
  }
}
</style>
