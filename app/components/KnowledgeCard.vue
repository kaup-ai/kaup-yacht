<script setup lang="ts">
import type { KnowledgeTopic } from '#shared/types/catalog'
import { guideSection, readingMinutes } from '~/utils/guideSection'
defineProps<{ topic: KnowledgeTopic }>()
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
</script>
<template>
  <article class="guide-tile">
    <NuxtLink :to="localePath('/knowledge/' + topic.slug)">
      <div class="photo">
        <img
          :src="guideImage(topic.slug)"
          v-bind="
            mediaSize(
              guideImage(topic.slug),
              '(max-width:650px) 30vw, (max-width:1024px) 46vw, 420px',
            )
          "
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="guide-copy">
        <div class="section-mark">
          {{ t(guideSection(topic.slug)) }}
          <span>· {{ t('guideMinutes', { count: readingMinutes(topic.slug, locale) }) }}</span>
        </div>
        <h3>{{ tr(topic.title) }}</h3>
        <p>{{ tr(topic.description) }}</p>
        <strong>{{ t('readCase') }} ↗</strong>
      </div>
    </NuxtLink>
  </article>
</template>
<style scoped>
.guide-tile {
  border-radius: 6px;
  overflow: hidden;
  background: white;
  min-width: 0;
  border: 1px solid #d4e1e7;
}
.guide-tile > a {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: #113347;
}
.photo {
  overflow: hidden;
  aspect-ratio: 1.92;
  background: #dbe5e9;
}
.photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}
.guide-tile:hover img {
  transform: scale(1.025);
}
.guide-copy {
  padding: clamp(17px, 1.65vw, 26px);
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.section-mark {
  font-size: 13px;
  color: #00686c;
  line-height: 1.5;
  font-weight: 650;
}
.section-mark span {
  font-weight: 470;
  color: #506879;
  white-space: nowrap;
}
.guide-copy h3 {
  font-size: clamp(20px, 1.52vw, 24px);
  font-weight: 630;
  margin: 12px 0;
  line-height: 1.32;
  letter-spacing: -0.015em;
}
.guide-copy p {
  font-size: 15px;
  line-height: 1.65;
  color: #466175;
  margin: 0 0 20px;
}
.guide-copy strong {
  margin-top: auto;
  color: #00696c;
  font-size: 14px;
}
.guide-tile:hover h3 {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}
@media (max-width: 650px) {
  .guide-tile > a {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(82px, 31%);
    align-items: start;
    gap: 12px;
    padding: 16px;
  }
  .guide-copy {
    display: contents;
  }
  .photo {
    grid-column: 2;
    grid-row: 2;
    aspect-ratio: 1.4;
    width: 100%;
    border-radius: 4px;
    align-self: start;
  }
  .section-mark {
    grid-row: 1;
    grid-column: 1/-1;
    display: flex;
    flex-wrap: wrap;
    gap: 0 6px;
    line-height: 1.45;
    font-size: 12px;
  }
  .guide-copy h3 {
    grid-row: 2;
    grid-column: 1;
    align-self: center;
    margin: 0;
    font-size: clamp(16px, 4.4vw, 20px);
    line-height: 1.4;
    text-wrap: pretty;
  }
  .guide-copy p {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    font-size: 14px;
    line-height: 1.55;
    grid-column: 1/-1;
    margin: 0;
  }
  .guide-copy strong {
    display: none;
  }
}
@media (max-width: 350px) {
  .guide-tile > a {
    padding: 13px;
    gap: 10px;
  }
  .section-mark {
    font-size: 12px;
  }
}
</style>
