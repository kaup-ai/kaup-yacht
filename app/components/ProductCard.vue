<script setup lang="ts">
import type { Boat } from '#shared/types/catalog'
import {
  coverOf,
  titleOf,
  isRendering,
  isSeries,
  materialOf,
  lengthOf,
  beamOf,
  widthKind,
  typeOfBoat,
} from '#shared/utils/fleet'
const props = defineProps<{ product: Boat; eager?: boolean; preview?: boolean }>()
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const { unit } = useSelection()
const title = computed(() => titleOf(props.product, locale.value))
const image = computed(() => coverOf(props.product))
const facts = computed(() => {
  const p = props.product
  const len = lengthOf(p, unit.value)
  const beam = beamOf(p, unit.value)
  const material = materialOf(p, locale.value)
  return [
    isSeries(p) ? t('boatSeries') : len,
    beam && t(widthKind(p)) + ' ' + beam,
    material,
  ].filter(Boolean)
})
</script>
<template>
  <article class="product-card vessel-card" :class="{ 'preview-card': preview }">
    <div class="card-view">
      <NuxtLink
        :to="localePath('/products/' + product.slug)"
        class="card-image"
        tabindex="-1"
        aria-hidden="true"
      >
        <img
          v-bind="
            mediaSize(
              image,
              preview ? '(max-width: 600px) 36vw, (max-width: 1024px) 46vw, 420px' : undefined,
            )
          "
          :src="image"
          :alt="title"
          :loading="eager ? 'eager' : 'lazy'"
          decoding="async"
        />
        <span v-if="isRendering(product)" class="render-label">{{ t('renderBadge') }}</span>
      </NuxtLink>
      <SaveBoat :product="product" compact />
    </div>
    <div class="card-content">
      <div class="identity">
        <span class="role">{{ tr(typeOfBoat(product)) }}</span>
        <h3 class="card-title">
          <NuxtLink :to="localePath('/products/' + product.slug)">{{ title }}</NuxtLink>
        </h3>
      </div>
      <div class="facts">
        <span v-for="fact in facts" :key="fact">{{ fact }}</span>
      </div>
      <div class="vessel-actions">
        <NuxtLink
          :to="localePath('/products/' + product.slug)"
          :aria-label="t('viewBoat') + ' · ' + title"
          >{{ t('viewBoat') }}</NuxtLink
        >
        <NuxtLink
          :to="{ path: localePath('/rfq'), query: { product: product.id } }"
          :aria-label="t('quoteNow') + ' · ' + title"
          >{{ t('quoteNow') }} <UIcon name="i-lucide-arrow-up-right" aria-hidden="true"
        /></NuxtLink>
      </div>
    </div>
  </article>
</template>
<style scoped>
.vessel-card {
  background: white;
  border-radius: 7px;
  display: flex;
  flex-direction: column;
  transition:
    box-shadow 0.18s,
    border-color 0.18s;
}
.vessel-card:hover {
  box-shadow: 0 8px 22px #112c4010;
}
.card-view {
  position: relative;
}
.card-view .save-wrap {
  position: absolute;
  top: 12px;
  right: 12px;
}
.card-image {
  aspect-ratio: 1.66;
  overflow: hidden;
  height: auto;
  background: #dce8ed;
}
.card-image img {
  object-position: center;
  transition: transform 0.42s;
}
@media (hover: hover) {
  .vessel-card:hover .card-image img {
    transform: scale(1.024);
  }
}
.render-label {
  position: absolute;
  left: 9px;
  bottom: 9px;
  color: #fff;
  background: #0f3146db;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 3px;
}
.card-content {
  padding: 18px 18px 6px;
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.role {
  display: block;
  font-size: 12px;
  color: #00676c;
  font-weight: 650;
  line-height: 1.4;
  letter-spacing: 0.04em;
}
.vessel-card .card-title {
  font-size: clamp(16px, 1.16vw, 20px);
  line-height: 1.42;
  font-weight: 655;
  margin: 6px 0 12px;
  min-height: 0;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}
.card-title a {
  display: block;
  color: #112f44;
}
.card-title a:hover,
.vessel-actions a:hover {
  color: #005a60;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.facts {
  display: flex;
  align-items: center;
  gap: 5px 0;
  flex-wrap: wrap;
  font-size: 13px;
  color: #476071;
  line-height: 1.55;
  font-variant-numeric: tabular-nums;
  margin-top: auto;
  margin-bottom: 15px;
}
.facts {
  column-gap: 17px;
  overflow: hidden;
}
.facts span {
  position: relative;
  max-width: 100%;
}
.facts span + span:before {
  content: '';
  position: absolute;
  left: -9px;
  top: 21%;
  height: 58%;
  width: 1px;
  background: #bdcdd5;
}
@supports (grid-template-rows: subgrid) {
  @media (min-width: 601px) {
    .vessel-card {
      display: grid;
      grid-row: span 4;
      grid-template-rows: subgrid;
      row-gap: 0;
      min-width: 0;
    }
    .card-content {
      display: grid;
      grid-row: span 3;
      grid-template-rows: subgrid;
      row-gap: 0;
    }
    .facts {
      align-self: start;
      margin-top: 0;
    }
  }
}
.vessel-actions {
  border-top: 1px solid var(--line);
  padding-top: 3px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 6px;
}
.vessel-actions a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  line-height: 1.35;
  min-height: 44px;
  font-size: 14px;
  color: #193e55;
  font-weight: 580;
}
.vessel-actions a:last-child {
  color: #a83d0c;
  font-weight: 680;
}
.vessel-actions .iconify {
  font-size: 16px;
}
@media (max-width: 1100px) {
  .card-content {
    padding: 14px 14px 5px;
  }
  .vessel-actions a {
    font-size: 13px;
  }
}
@media (max-width: 600px) {
  .vessel-card .card-title {
    font-size: 18px;
  }
  .facts {
    font-size: 14px;
  }
  .vessel-actions a {
    font-size: 15px;
  }
  .card-content {
    padding: 18px 17px 8px;
  }
}
@media (max-width: 600px) {
  .vessel-card.preview-card {
    display: grid;
    position: relative;
    grid-template-columns: 36% minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
    gap: 0 14px;
    padding: 14px 14px 5px;
  }
  .preview-card .card-content {
    display: contents;
  }
  .preview-card .card-view {
    grid-row: 1 / span 2;
    position: static;
    align-self: start;
  }
  .preview-card .card-image {
    position: relative;
    aspect-ratio: 1.66;
    border-radius: 4px;
  }
  .preview-card .card-view .save-wrap {
    right: 4px;
    top: 3px;
  }
  .preview-card .card-view :deep(.save-boat.compact) {
    border-radius: 5px;
    box-shadow: none;
  }
  .preview-card .render-label {
    font-size: 10px;
    left: 3px;
    bottom: 3px;
    padding: 2px 4px;
  }
  .preview-card .identity {
    padding-top: 1px;
  }
  .preview-card .role {
    padding-right: 34px;
    font-size: 12px;
    min-height: 29px;
    letter-spacing: 0;
  }
  .preview-card .card-title {
    margin: 4px 0 8px;
    font-size: 16px;
    line-height: 1.35;
  }
  .preview-card .facts {
    margin: 0 0 12px;
    font-size: 13px;
    gap: 4px 15px;
  }
  .preview-card .vessel-actions {
    grid-column: 1 / -1;
    margin-top: 3px;
  }
  .preview-card .vessel-actions a {
    font-size: 14px;
  }
}
@media (max-width: 350px) {
  .vessel-card.preview-card {
    gap: 0 10px;
    padding-inline: 11px;
    grid-template-columns: 33% minmax(0, 1fr);
  }
  .preview-card .card-title {
    font-size: 15px;
  }
}
</style>
