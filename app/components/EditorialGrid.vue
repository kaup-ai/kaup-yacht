<script setup lang="ts">
import type { Briefing } from '#shared/types/catalog'
import { printDate, storyPath } from '#shared/utils/publications'
defineProps<{ items: Briefing[] }>()
const { tr } = useLocalized()
const localePath = useLocalePath()
const { locale, t } = useI18n()
</script>
<template>
  <div class="stories">
    <article v-for="item in items" :key="item.slug">
      <NuxtLink :to="localePath(storyPath(item))">
        <img
          :src="item.image"
          v-bind="mediaSize(item.image)"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div>
          <div class="meta">
            {{ tr(item.topic) }}
            <time :datetime="item.date">{{ printDate(item.date, locale) }}</time>
          </div>
          <h3>{{ tr(item.title) }}</h3>
          <p>{{ tr(item.summary) }}</p>
          <span>{{ t('newsLink') }} ↗</span>
        </div>
      </NuxtLink>
    </article>
  </div>
</template>
<style scoped>
.stories {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 2.3vw, 36px);
}
article a {
  height: 100%;
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--line);
  padding-bottom: 24px;
}
article a > div {
  display: flex;
  flex: 1;
  flex-direction: column;
}
img {
  width: 100%;
  aspect-ratio: 1.94;
  height: auto;
  object-fit: cover;
  border-radius: 5px;
}
.meta {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  color: var(--ocean);
  margin: 19px 0 10px;
  font-size: 13px;
  font-weight: 600;
}
time {
  color: var(--muted);
  font-weight: 480;
}
h3 {
  font-size: clamp(20px, 1.65vw, 25px);
  line-height: 1.3;
  letter-spacing: -0.015em;
  font-weight: 625;
  margin-bottom: 12px;
}
p {
  font-size: 15px;
  color: #425d72;
  line-height: 1.7;
  margin: 0 0 20px;
}
span {
  margin-top: auto;
  font-size: 14px;
  font-weight: 610;
  color: var(--ocean);
}
a:hover h3 {
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
}
@media (max-width: 800px) {
  .stories {
    grid-template-columns: 1fr;
    gap: 25px;
  }
  article a {
    display: grid;
    grid-template-columns: 32% 1fr;
    gap: 20px;
  }
  .meta {
    margin-top: 0;
  }
  img {
    aspect-ratio: 1.33;
  }
}
@media (max-width: 560px) {
  article a {
    display: flex;
    gap: 16px;
  }
  img {
    aspect-ratio: 2.12;
  }
}
</style>
