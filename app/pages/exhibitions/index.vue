<script setup lang="ts">
import { exhibitions } from '#shared/data/shows'
import { storyPath, printDate } from '#shared/utils/publications'
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const { events, status } = useShowCalendar()
const regions = ['all', ...new Set(exhibitions.map((s) => s.region))]
const region = useState('shows:region', () => 'all')
const visible = computed(() =>
  events.value.filter((item) => region.value === 'all' || item.region === region.value),
)
usePublicationIndex('/exhibitions', exhibitions)
</script>
<template>
  <div class="container journal agenda">
    <div class="eyebrow">KAUP YACHT / {{ t('navShows') }}</div>
    <h1>{{ t('exhibitionsPageTitle') }}</h1>
    <p>{{ t('exhibitionsPageDesc') }}</p>
    <JournalNav />
    <div class="region-bar">
      <div role="group" :aria-label="t('regionFilter')">
        <button
          v-for="key in regions"
          :key="key"
          type="button"
          :aria-pressed="key === region"
          @click="region = key"
        >
          {{ t('region_' + key) }}
        </button>
      </div>
      <span role="status">{{ t('showCount', { count: visible.length }, visible.length) }}</span>
    </div>
    <article v-for="s in visible" :key="s.slug">
      <div class="dates">
        <time :datetime="s.date">{{ printDate(s.date, locale, s.end) }}</time>
        <span v-if="status(s) !== 'next'">{{
          t(status(s) === 'current' ? 'eventCurrent' : 'eventPastOne')
        }}</span>
        <span v-else>{{ tr(s.city) }}</span>
      </div>
      <div class="agenda-copy">
        <span>{{ tr(s.focus) }}</span>
        <h2>
          <NuxtLink :to="localePath(storyPath(s))">{{ tr(s.title) }} </NuxtLink>
        </h2>
        <p class="event-summary">{{ tr(s.summary) }}</p>
        <p>
          <UIcon name="i-lucide-map-pin" aria-hidden="true" />{{ tr(s.location)
          }}<template v-if="status(s) !== 'next'"> · {{ tr(s.city) }}</template>
        </p>
      </div>
      <div class="links">
        <NuxtLink class="text-link" :to="localePath(storyPath(s))">{{ t('showLink') }} ↗</NuxtLink>
        <CalendarDownload v-if="status(s) !== 'past'" :show="s" />
      </div>
    </article>
    <p class="notice">{{ t('eventNotice') }}</p>
    <NuxtLink class="show-checklist" :to="localePath('/knowledge/boat-show-quote-checklist')">
      <UIcon name="i-lucide-clipboard-check" aria-hidden="true" />
      {{ t('showChecklist') }} →
    </NuxtLink>
    <QuoteBand />
  </div>
</template>
<style scoped>
.show-checklist {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  margin-top: 23px;
  color: var(--ocean);
  font-weight: 650;
}
.show-checklist:hover {
  text-decoration: underline;
}
.agenda {
  padding-bottom: 0;
}
.region-bar,
.region-bar > div {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.region-bar {
  justify-content: space-between;
  margin: 0 0 22px;
}
.region-bar span {
  color: var(--muted);
  font-size: 14px;
}
.region-bar button {
  background: transparent;
  border: 1px solid #aac0ce;
  padding: 10px 18px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 560;
  min-height: 44px;
}
.region-bar button[aria-pressed='true'] {
  color: white;
  background: var(--ink);
  border-color: var(--ink);
}
.region-bar button:hover {
  border-color: var(--ocean);
}
article {
  display: grid;
  grid-template-columns: minmax(190px, 0.78fr) 2.35fr auto;
  gap: clamp(24px, 3vw, 48px);
  align-items: center;
  padding: 32px 0;
  border-top: 1px solid #c2d3dc;
}
article:first-of-type {
  border-top: 2px solid var(--ocean);
}
article:last-of-type {
  border-bottom: 1px solid var(--line);
}
time {
  font-size: clamp(19px, 1.6vw, 26px);
  font-weight: 630;
  display: block;
  line-height: 1.25;
  font-variant-numeric: tabular-nums;
}
.dates span {
  display: block;
  color: var(--muted);
  margin-top: 8px;
  font-size: 15px;
}
.agenda-copy {
  border-left: 1px solid #cadade;
  padding-left: clamp(24px, 3vw, 48px);
}
.agenda-copy > span {
  font-size: 13px;
  color: var(--ocean);
  font-weight: 620;
}
h2 {
  font-size: clamp(22px, 2.1vw, 32px);
  font-weight: 630;
  line-height: 1.25;
  letter-spacing: -0.028em;
  margin: 7px 0 10px;
}
h2 a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
}
.agenda-copy p {
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1.45;
  font-size: 15px;
  color: #405e70;
  margin: 0;
}
.agenda-copy p.event-summary {
  font-size: 15px;
  line-height: 1.55;
  margin-bottom: 12px;
  color: #415c70;
}
.iconify {
  flex-shrink: 0;
}
.links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
}
.links > .text-link {
  display: flex;
  align-items: center;
  min-height: 44px;
  font-size: 15px;
}
.agenda .notice {
  font-size: 14px;
  margin: 24px 0;
}
@media (max-width: 860px) {
  article {
    grid-template-columns: 165px 1fr;
    gap: 12px 20px;
    padding: 25px 0;
  }
  .agenda-copy {
    padding-left: 0;
    border: 0;
  }
  .links {
    grid-column: 2;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 8px 22px;
  }
  time {
    font-size: 17px;
  }
  .dates {
    align-self: start;
  }
}
@media (max-width: 640px) {
  .region-bar > div {
    gap: 6px;
  }
  .region-bar button {
    padding: 8px 10px;
    font-size: 13px;
  }
  .region-bar span {
    font-size: 13px;
  }
  article {
    grid-template-columns: 1fr;
  }
  .dates {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 6px 13px;
  }
  .dates span {
    margin: 0;
    font-size: 14px;
  }
  .links {
    grid-column: 1;
  }
  .agenda-copy p {
    font-size: 14px;
  }
}
</style>
