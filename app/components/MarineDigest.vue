<script setup lang="ts">
import { news } from '#shared/data/editorial'
import { printDate, storyPath } from '#shared/utils/publications'
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const { events, upcoming } = useShowCalendar()
const calendar = computed(() => (upcoming.value.length ? upcoming.value : events.value).slice(0, 3))
</script>
<template>
  <section class="digest">
    <div class="container">
      <div>
        <header>
          <h2>{{ t('navNews') }}</h2>
          <NuxtLink :to="localePath('/news')">{{ t('newsAll') }} →</NuxtLink>
        </header>
        <NuxtLink
          v-for="story in news.slice(0, 3)"
          :key="story.slug"
          :to="localePath(storyPath(story))"
          class="dispatch"
        >
          <time :datetime="story.date">{{ printDate(story.date, locale) }}</time>
          <strong>{{ tr(story.title) }}</strong><UIcon
            name="i-lucide-arrow-up-right"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>
      <div>
        <header>
          <h2>{{ t(upcoming.length ? 'eventNext' : 'eventPast') }}</h2>
          <NuxtLink :to="localePath('/exhibitions')">{{ t('showsAll') }} →</NuxtLink>
        </header>
        <NuxtLink
          v-for="s in calendar"
          :key="s.slug"
          :to="localePath(storyPath(s))"
          class="dispatch show"
        >
          <time :datetime="s.date">{{ printDate(s.date, locale, s.end) }}</time>
          <strong
            >{{ tr(s.title) }}<small>{{ tr(s.city) }}</small></strong
          ><UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
<style scoped>
.digest {
  background: #102f44;
  color: #fff;
}
.digest .container {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 6%;
  padding-block: clamp(36px, 5vw, 74px);
}
header,
.dispatch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
header {
  margin-bottom: 22px;
}
h2 {
  font-size: clamp(24px, 2.1vw, 34px);
  font-weight: 620;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: white;
}
header a {
  font-size: 14px;
  color: #9de1de;
  font-weight: 580;
  min-height: 44px;
  display: flex;
  align-items: center;
  white-space: nowrap;
}
.dispatch {
  display: grid;
  grid-template-columns: 110px 1fr 19px;
  min-height: 96px;
  padding: 16px 0;
  border-top: 1px solid #ffffff36;
  color: white;
}
.show {
  grid-template-columns: 130px 1fr 19px;
}
time,
small {
  font-size: 13px;
  color: #c0d3df;
  font-variant-numeric: tabular-nums;
  font-weight: 470;
  display: block;
}
strong {
  font-size: clamp(16px, 1.24vw, 19px);
  font-weight: 570;
  line-height: 1.45;
}
.dispatch:hover strong,
header a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.iconify {
  color: #98e2df;
  font-size: 19px;
}
@media (max-width: 1120px) {
  .dispatch {
    grid-template-columns: 1fr 20px;
    gap: 6px;
  }
  .iconify {
    grid-column: 2;
    grid-row: 1/3;
  }
  strong {
    grid-column: 1;
  }
}
@media (max-width: 740px) {
  .digest .container {
    grid-template-columns: 1fr;
    gap: 42px;
  }
  header {
    margin-bottom: 10px;
  }
  .dispatch {
    min-height: 0;
  }
}
</style>
