<script setup lang="ts">
import { news } from '#shared/data/editorial'
import { storyPath, printDate } from '#shared/utils/publications'
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const lead = news[0]!
usePublicationIndex('/news', news)
</script>
<template>
  <div class="container journal">
    <div class="eyebrow">KAUP YACHT / {{ t('navNews') }}</div>
    <h1>{{ t('newsPageTitle') }}</h1>
    <p>{{ t('newsPageDesc') }}</p>
    <JournalNav />
    <NuxtLink :to="localePath(storyPath(lead))" class="cover-story">
      <img
        :src="lead.image"
        v-bind="mediaSize(lead.image, '(max-width:800px) 94vw, 700px')"
        fetchpriority="high"
        alt=""
      />
      <div>
        <div class="eyebrow">
          {{ tr(lead.topic) }} ·
          <time :datetime="lead.date">{{ printDate(lead.date, locale) }}</time>
        </div>
        <h2>{{ tr(lead.title) }}</h2>
        <p>{{ tr(lead.summary) }}</p>
        <strong>{{ t('newsLink') }} ↗</strong>
      </div>
    </NuxtLink>
    <section>
      <SectionHead :title="t('newsArchive')"
        ><NuxtLink class="text-link" :to="localePath('/exhibitions')"
          >{{ t('navShows') }} →</NuxtLink
        ></SectionHead
      >
      <EditorialGrid :items="news.slice(1)" />
    </section>
    <a class="feed text-link" :href="locale === 'zh' ? '/zh/news.xml' : '/news.xml'">
      <UIcon name="i-lucide-rss" aria-hidden="true" /> {{ t('guideFeed') }}
    </a>
    <QuoteBand />
  </div>
</template>
<style scoped>
.feed {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 25px;
  min-height: 44px;
}
.journal {
  padding-bottom: 0;
}
.cover-story {
  border-radius: 7px;
  margin-top: 0;
  overflow: hidden;
}
.cover-story h2 {
  font-weight: 620;
  line-height: 1.21;
}
.cover-story img {
  min-width: 0;
}
.cover-story img[src$='.svg'] {
  object-fit: contain;
  background: #0b3643;
}
@media (max-width: 800px) {
  .cover-story {
    grid-template-columns: 1fr;
    margin-bottom: 32px;
  }
  .cover-story img {
    aspect-ratio: 2.16;
    min-height: 0;
    height: auto;
  }
  .cover-story > div {
    padding: 24px;
  }
  .cover-story h2 {
    font-size: 25px;
    margin: 12px 0;
  }
  .cover-story p {
    line-height: 1.6;
    font-size: 15px;
    margin-bottom: 19px;
  }
}
</style>
