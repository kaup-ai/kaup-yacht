<script setup lang="ts">
import { reading } from '#shared/data/reader'
import { guideSections } from '~/utils/guideSection'
import { matchingGuides } from '#shared/utils/boatSearch'
import { knowledgeTopics } from '#shared/data/knowledge'
import { DEFAULT_SITE_URL, absoluteUrl } from '#shared/utils/seo'

const { t, locale } = useI18n()
const { tr } = useLocalized()
const lead = knowledgeTopics.find((g) => g.order === 8)!
// Retain a reader's filters when they open an article and go back, or switch languages.
// The free-text query stays in this tab, outside the URL and persistent storage.
const q = useState('reading:search', () => '')
const section = useState('reading:section', () => 'all')
const narrowed = computed(() => !!q.value.trim() || section.value !== 'all')
const byTopic = Object.keys(guideSections).map((key) => ({
  key,
  label: guideSections[key]!,
  count: knowledgeTopics.filter((topic) => key === 'all' || reading[topic.slug]?.section === key)
    .length,
}))
const filtered = computed(() => {
  const selection = q.value.trim() ? matchingGuides(q.value) : knowledgeTopics
  return selection
    .filter(
      (topic) =>
        (section.value === 'all' || reading[topic.slug]?.section === section.value) &&
        (topic !== lead || narrowed.value),
    )
    .slice()
    .sort((a, b) => b.order - a.order)
})
const listed = computed(() => [lead, ...filtered.value.filter((topic) => topic !== lead)])
function reset() {
  section.value = 'all'
  q.value = ''
}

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
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: listed.value.map((topic, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: tr(topic.title),
          url: canonical.value + '/' + topic.slug,
        })),
      },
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
  image: guideImage(lead.slug),
  jsonLd,
})
</script>
<template>
  <div class="container journal">
    <div class="eyebrow">KAUP YACHT / {{ t('siteNavKnowledge') }}</div>
    <h1>{{ t('knowledgePageTitle') }}</h1>
    <div class="library-intro">
      <p>{{ t('knowledgePageDesc') }}</p>
      <a href="#guide-library" class="skip-cover"
        >{{ t('goLibrary', { count: knowledgeTopics.length }) }}
        <UIcon name="i-lucide-arrow-down" aria-hidden="true"
      /></a>
    </div>
    <JournalNav />
    <NuxtLink class="cover-story" :to="localePath('/knowledge/' + lead.slug)">
      <img
        :src="guideImage(lead.slug)"
        v-bind="mediaSize(guideImage(lead.slug), '(max-width:820px) 94vw, 710px')"
        alt=""
        fetchpriority="high"
      />
      <div>
        <span class="eyebrow">{{ t('editorPick') }}</span>
        <h2>{{ tr(lead.title) }}</h2>
        <p>{{ tr(lead.description) }}</p>
        <strong>{{ t('readCase') }} →</strong>
      </div>
    </NuxtLink>
    <div id="guide-library" class="reading-controls" tabindex="-1">
      <h2>
        {{ t(narrowed ? 'libraryResults' : 'guideLibrary') }}
        <small>({{ narrowed ? filtered.length : knowledgeTopics.length }})</small>
      </h2>
      <div class="find-guide">
        <label for="search-guides" class="sr-only">{{ t('guideSearch') }}</label>
        <UIcon name="i-lucide-search" aria-hidden="true" />
        <input
          id="search-guides"
          v-model="q"
          type="search"
          :placeholder="t('guideSearch')"
          maxlength="100"
        />
      </div>
      <label class="compact-topic"
        ><span class="sr-only">{{ t('libraryTopic') }}</span>
        <select v-model="section">
          <option v-for="group in byTopic" :key="group.key" :value="group.key">
            {{ t(group.label) }} ({{ group.count }})
          </option>
        </select>
      </label>
    </div>
    <div class="sections" role="group" :aria-label="t('guideAll')">
      <button
        v-for="(label, key) in guideSections"
        :key="key"
        type="button"
        :aria-pressed="section === key"
        @click="section = key"
      >
        {{ t(label) }}
      </button>
    </div>
    <div v-if="narrowed" class="reading-applied" role="status">
      <span>{{ t('guideCount', { count: filtered.length }, filtered.length) }}</span>
      <button type="button" class="link-button" @click="reset">{{ t('reset') }}</button>
    </div>
    <div v-if="filtered.length" class="ia-grid ia-grid-3 guide-shelf">
      <KnowledgeCard v-for="topic in filtered" :key="topic.slug" :topic="topic" />
    </div>
    <div v-else class="empty">
      <h2>{{ t('guideNone') }}</h2>
      <NuxtLink
        v-if="q.trim()"
        class="text-link"
        :to="{ path: localePath('/products'), query: { q: q.trim() } }"
        >{{ t('searchWholeSite') }} →</NuxtLink
      >
      <NuxtLink v-else class="text-link" :to="localePath('/products')"
        >{{ t('backBrowse') }} →</NuxtLink
      >
    </div>
    <div class="library-foot">
      <a href="#guide-library" class="back-guides">{{ t('libraryTop') }} ↑</a>
      <a class="feed" :href="locale === 'zh' ? '/zh/feed.xml' : '/feed.xml'"
        ><UIcon name="i-lucide-rss" aria-hidden="true" /> {{ t('guideFeed') }}</a
      >
    </div>
    <QuoteBand />
  </div>
</template>
<style scoped>
.journal {
  padding-bottom: 0;
}
.journal .cover-story {
  margin-top: 0;
  border-radius: 7px;
}
.cover-story h2 {
  line-height: 1.2;
  font-weight: 600;
}
.cover-story > img {
  min-width: 0;
}
.reading-controls {
  display: flex;
  gap: 20px;
  justify-content: space-between;
  align-items: center;
  margin: 50px 0 24px;
}
.reading-controls h2 {
  font-size: clamp(24px, 2.3vw, 34px);
  font-weight: 620;
  line-height: 1.2;
  margin: 0;
}
.reading-controls small {
  font-size: 17px;
  font-weight: 460;
  color: #4c6879;
}
.reading-controls input {
  font-size: 16px;
  min-width: min(330px, 100%);
  height: 48px;
}
.sections {
  display: flex;
  gap: 10px 25px;
  flex-wrap: wrap;
  margin: 0 0 26px;
  border-bottom: 1px solid #c2d7e1;
}
.sections button {
  color: #415b70;
  font-size: 15px;
  font-weight: 570;
  min-height: 44px;
  padding-bottom: 9px;
  border-bottom: 3px solid transparent;
}
.sections button[aria-pressed='true'] {
  color: #00676b;
  border-color: #00676b;
}
.feed {
  color: #00676b;
  font-weight: 640;
  display: inline-flex;
  gap: 8px;
  align-items: center;
  padding: 24px 0;
}
@media (max-width: 650px) {
  .reading-controls {
    align-items: stretch;
    flex-direction: column;
    margin-top: 25px;
  }
  .sections {
    gap: 0 18px;
  }
  .sections button {
    font-size: 14px;
    padding-bottom: 4px;
  }
  .cover-story > div {
    padding: 22px;
  }
  .cover-story > img {
    width: 100%;
    height: auto;
    aspect-ratio: 1.72;
    object-fit: cover;
  }
}
.library-intro {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px 28px;
  margin-bottom: 26px;
}
.library-intro p {
  margin: 0;
  line-height: 1.65;
  color: var(--muted);
  max-width: 744px;
  font-size: 16px;
}
.skip-cover,
.back-guides {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  color: #006368;
  font-weight: 620;
  flex: none;
}
.skip-cover:hover,
.back-guides:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.skip-cover .iconify {
  font-size: 17px;
}
.find-guide {
  position: relative;
  display: flex;
}
.find-guide .iconify {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 14px;
  font-size: 18px;
  pointer-events: none;
  color: #3a586b;
}
.reading-controls .find-guide input {
  width: 100%;
  padding-left: 41px;
  min-width: 0;
}
.find-guide {
  width: min(100%, 375px);
}
#guide-library {
  scroll-margin-top: 15px;
}
#guide-library:focus {
  outline: none;
}
.reading-controls input::placeholder {
  color: #536b79;
}
.reading-applied,
.library-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  justify-content: space-between;
}
.reading-applied {
  margin: -10px 0 14px;
  font-size: 14px;
  color: #405d70;
}
.reading-applied .link-button {
  min-height: 44px;
  font-size: 14px;
  font-weight: 600;
}
.library-foot {
  font-size: 14px;
}
.compact-topic {
  display: none;
}
@media (max-width: 810px) {
  .library-intro {
    display: block;
    margin-bottom: 4px;
  }
  .library-intro p {
    font-size: 15px;
  }
  .skip-cover {
    font-size: 14px;
  }
  .sections {
    display: none;
  }
  .compact-topic {
    display: block;
    min-width: 0;
  }
  .compact-topic select {
    width: 100%;
    min-height: 48px;
    font-size: 16px;
    padding: 9px 12px;
    color: #15354a;
    font-weight: 540;
  }
  .reading-controls {
    display: grid;
    grid-template-columns: 1.2fr minmax(0, 1fr);
    margin: 28px 0 18px;
    gap: 12px;
  }
  .reading-controls h2 {
    grid-column: 1/-1;
  }
  .find-guide {
    width: 100%;
  }
  .guide-shelf {
    gap: 12px;
  }
}
@media (max-width: 650px) {
  .reading-controls,
  .guide-shelf {
    grid-template-columns: minmax(0, 1fr);
  }
  .reading-controls {
    gap: 10px;
  }
  .reading-controls h2 {
    margin-bottom: 4px;
  }
}
</style>
