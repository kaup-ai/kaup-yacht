<script setup lang="ts">
import { photoId, photoReference } from '#shared/utils/photoReference'
import { galleryJumps, galleryView } from '#shared/data/gallery'
import type { Boat } from '#shared/types/catalog'
import { galleryOf, titleOf, isRendering } from '#shared/utils/fleet'
const props = defineProps<{ boat: Boat }>()
const { t, locale } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const images = computed(() => galleryOf(props.boat))
const { tr } = useLocalized()
const active = ref(0)
const jumps = computed(() => galleryJumps(props.boat.id, images.value))
const view = (n: number) => galleryView(props.boat.id, images.value[n] ?? '')
const ratio = computed(() => {
  const { width, height } = mediaSize(images.value[0] ?? '')
  return width && height ? Math.max(1.23, Math.min(width / height, 2.16)) : 1.6
})
const current = computed(() => images.value[active.value]!)
const dialog = ref<HTMLDialogElement>()
const rail = ref<HTMLDivElement>()
const enlarged = ref(false)
const viewport = ref<HTMLDivElement>()
const photoAspect = computed(() => {
  const { width, height } = mediaSize(current.value)
  return width && height ? width / height : 1
})
function centerImage() {
  const box = viewport.value
  if (!box) return
  box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2
  box.scrollTop = (box.scrollHeight - box.clientHeight) / 2
}
let resizeObserver: ResizeObserver | undefined
onMounted(() => {
  if (!viewport.value || !('ResizeObserver' in window)) return
  resizeObserver = new ResizeObserver(() => {
    if (enlarged.value) centerImage()
  })
  resizeObserver.observe(viewport.value)
})
onBeforeUnmount(() => resizeObserver?.disconnect())
async function toggleScale() {
  enlarged.value = !enlarged.value
  await nextTick()
  centerImage()
  if (enlarged.value) viewport.value?.focus({ preventScroll: true })
}
let drag: { id: number; x: number; y: number; left: number; top: number } | undefined
function startDrag(e: PointerEvent) {
  const box = viewport.value
  if (!box || !enlarged.value || e.pointerType === 'touch' || e.button !== 0) return
  e.preventDefault()
  box.focus({ preventScroll: true })
  box.setPointerCapture(e.pointerId)
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, left: box.scrollLeft, top: box.scrollTop }
}
function moveDrag(e: PointerEvent) {
  const box = viewport.value
  if (!box || !drag || !enlarged.value || drag.id !== e.pointerId) return
  box.scrollLeft = drag.left - (e.clientX - drag.x)
  box.scrollTop = drag.top - (e.clientY - drag.y)
}
function stopDrag() {
  drag = undefined
}
const label = (n: number) => t('imageCounter', { current: n + 1, total: images.value.length })
const description = (n: number) =>
  [
    titleOf(props.boat, locale.value),
    isRendering(props.boat) ? t('renderBadge') : '',
    tr(view(n)?.name),
    label(n),
  ]
    .filter(Boolean)
    .join(' · ')
function show(n: number) {
  stopDrag()
  enlarged.value = false
  active.value = (n + images.value.length) % images.value.length
  const el = rail.value?.children[active.value] as HTMLElement | undefined
  if (el && rail.value) {
    rail.value.scrollLeft = el.offsetLeft - (rail.value.clientWidth - el.offsetWidth) / 2
    if (rail.value.contains(document.activeElement)) el.focus({ preventScroll: true })
  }
}
let start: { x: number; y: number } | undefined
function begin(ev: TouchEvent) {
  const touch = ev.touches[0]
  start =
    !enlarged.value && touch && ev.touches.length === 1
      ? { x: touch.clientX, y: touch.clientY }
      : undefined
}
function end(ev: TouchEvent) {
  const touch = ev.changedTouches[0]
  if (start && touch) {
    const delta = start.x - touch.clientX
    if (Math.abs(delta) > 45 && Math.abs(delta) > Math.abs(start.y - touch.clientY) * 1.5)
      show(active.value + Math.sign(delta))
  }
  start = undefined
}
const askForImage = computed(() => ({
  path: localePath('/rfq'),
  query: { product: props.boat.id, photo: photoId(current.value) },
}))
function openReference() {
  if (!route.hash.startsWith('#view-')) return
  const focus = photoReference(props.boat, route.hash.slice(6))
  if (focus) show(focus.index)
}
onMounted(openReference)
watch(() => route.hash, openReference)
function zoom() {
  dialog.value?.showModal()
}
</script>
<template>
  <section
    class="boat-gallery"
    :aria-label="t('gallery')"
    @keydown.left.stop.prevent="show(active - 1)"
    @keydown.right.stop.prevent="show(active + 1)"
  >
    <div
      class="image-stage"
      :style="{ aspectRatio: ratio }"
      @touchstart.passive="begin"
      @touchend.passive="end"
    >
      <button
        type="button"
        class="zoom"
        :aria-label="t('lookCloser') + ' · ' + description(active)"
        @click="zoom"
      >
        <img
          :key="current"
          :src="current"
          v-bind="mediaSize(current, '(max-width: 950px) 95vw, 730px')"
          :alt="description(active)"
          fetchpriority="high"
        />
        <span class="zoom-mark"><UIcon name="i-lucide-expand" aria-hidden="true" /></span>
      </button>
      <strong v-if="isRendering(boat)" class="rendered">{{ t('renderBadge') }}</strong>
      <div v-if="images.length > 1" class="gallery-nav">
        <button type="button" :aria-label="t('prevPhoto')" @click="show(active - 1)">
          <UIcon name="i-lucide-chevron-left" aria-hidden="true" />
        </button>
        <span role="status">{{ active + 1 }} / {{ images.length }}</span>
        <button type="button" :aria-label="t('nextPhoto')" @click="show(active + 1)">
          <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
        </button>
      </div>
    </div>
    <div v-if="jumps.length > 1" class="jump no-print">
      <label
        ><UIcon name="i-lucide-images" aria-hidden="true" /><span>{{ t('jumpPhoto') }}</span>
        <select
          :value="view(active)?.key"
          @keydown.left.stop
          @keydown.right.stop
          @change="
            show(
              jumps.find((j) => j.key === ($event.target as HTMLSelectElement).value)?.index ?? 0,
            )
          "
        >
          <option v-for="j in jumps" :key="j.key" :value="j.key">{{ tr(j.name) }}</option>
        </select>
      </label>
      <button
        v-if="jumps.some((j) => j.key === 'plans')"
        type="button"
        @click="show(jumps.find((j) => j.key === 'plans')!.index)"
      >
        {{ t('viewPlans') }} ↗
      </button>
    </div>
    <div
      v-if="images.length > 1"
      ref="rail"
      class="film"
      @keydown.home.prevent="show(0)"
      @keydown.end.prevent="show(images.length - 1)"
    >
      <button
        v-for="(img, i) in images"
        :key="img"
        type="button"
        :tabindex="active === i ? 0 : -1"
        :aria-label="[tr(view(i)?.name), label(i)].filter(Boolean).join(' · ')"
        :aria-pressed="i === active"
        @click="show(i)"
      >
        <img v-bind="mediaSize(img, '90px')" :src="img" alt="" decoding="async" loading="lazy" />
      </button>
    </div>
    <dialog
      ref="dialog"
      :aria-label="t('gallery')"
      @click.self="dialog?.close()"
      @close="enlarged = false"
      @touchstart.passive="begin"
      @touchend.passive="end"
    >
      <button type="button" class="close" :aria-label="t('closePhoto')" @click="dialog?.close()">
        <UIcon name="i-lucide-x" aria-hidden="true" />
      </button>
      <div class="viewer-title">
        <span>{{ titleOf(boat, locale) }}</span>
        <small v-if="view(active)">{{ tr(view(active)?.name) }}</small>
      </div>
      <button
        class="scale"
        type="button"
        :aria-pressed="enlarged"
        :aria-label="t(enlarged ? 'zoomFit' : 'zoomView')"
        @click="toggleScale"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="7.25" />
          <path d="m16 16 5 5 M7.5 10.5h6" />
          <path v-if="!enlarged" d="M10.5 7.5v6" />
        </svg>
      </button>
      <div
        ref="viewport"
        class="zoom-viewport"
        :tabindex="enlarged ? 0 : -1"
        role="region"
        :aria-label="t('inspectPhoto')"
        :class="{ enlarged }"
        :style="{ '--photo-aspect': photoAspect }"
        @pointerdown="startDrag"
        @pointermove="moveDrag"
        @pointerup="stopDrag"
        @pointercancel="stopDrag"
        @lostpointercapture="stopDrag"
        @keydown.left.stop="enlarged || show(active - 1)"
        @keydown.right.stop="enlarged || show(active + 1)"
      >
        <img
          :src="current"
          draggable="false"
          v-bind="mediaSize(current, enlarged ? '225vw' : '100vw')"
          :alt="description(active)"
          loading="lazy"
        />
      </div>
      <div class="gallery-nav">
        <button type="button" :aria-label="t('prevPhoto')" @click="show(active - 1)">
          <UIcon name="i-lucide-chevron-left" aria-hidden="true" />
        </button>
        <span role="status">{{ active + 1 }} / {{ images.length }}</span>
        <button type="button" :aria-label="t('nextPhoto')" @click="show(active + 1)">
          <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
        </button>
      </div>
      <NuxtLink class="ask-photo" :to="askForImage" @click="dialog?.close()">
        {{ t('quotePhoto') }} <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
      </NuxtLink>
    </dialog>
  </section>
</template>
<style scoped>
.jump,
.jump label,
.jump button {
  display: flex;
  align-items: center;
  gap: 8px;
}
.jump {
  justify-content: space-between;
  padding-top: 8px;
  color: #355268;
  font-size: 14px;
}
.jump select {
  appearance: auto;
  min-height: 44px;
  min-width: 90px;
  max-width: 100%;
  color-scheme: light;
  border: 1px solid #afc4ce;
  background: #fff;
  color: #102c40;
  font: inherit;
  font-weight: 620;
  padding: 0 8px;
}
.jump select:focus-visible {
  outline: 2px solid var(--ocean);
  outline-offset: 2px;
}
.jump option {
  background: #fff;
  color: #102c40;
}
@supports (appearance: base-select) {
  .jump select,
  .jump select::picker(select) {
    appearance: base-select;
  }
  .jump select {
    align-items: center;
    gap: 12px;
  }
  .jump select::picker(select) {
    margin-block: 4px;
    border: 1px solid #afc4ce;
    border-radius: 6px;
    background: #fff;
    box-shadow: 0 6px 20px #102c4026;
    min-width: 11rem;
    padding: 4px;
  }
  .jump option {
    min-height: 40px;
    padding: 8px 12px;
    border-radius: 4px;
  }
  .jump option:checked {
    color: #fff;
    background: #075963;
  }
  .jump option:is(:hover, :focus-visible):not(:checked) {
    color: #102c40;
    background: #d9eef0;
  }
}
.jump .iconify {
  flex: none;
  font-size: 18px;
  color: var(--ocean);
}
.jump button {
  color: var(--ocean);
  min-height: 44px;
  font-weight: 630;
  white-space: nowrap;
}
.jump button:hover {
  text-decoration: underline;
}
.jump + .film {
  padding-top: 4px;
}
@media (max-width: 580px) {
  .jump label span:not(.iconify) {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
  }
  .jump label {
    gap: 3px;
  }
  .jump button {
    font-size: 13px;
  }
  .jump select {
    font-size: 16px;
  }
  .jump {
    padding-top: 3px;
  }
}

.boat-gallery {
  min-width: 0;
}
.image-stage {
  position: relative;
  aspect-ratio: 1.52;
  background: #e8eff2;
  overflow: hidden;
  border-radius: 7px;
}
.zoom,
.zoom img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  cursor: zoom-in;
}
.zoom:focus-visible {
  outline-offset: -4px;
}
.gallery-nav,
.zoom-mark,
.close,
.rendered {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  background: #082536df;
  border-radius: 5px;
  bottom: 16px;
}
.gallery-nav {
  left: 16px;
  gap: 4px;
}
.gallery-nav span {
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.gallery-nav button,
.zoom-mark,
.close {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  font-size: 21px;
}
.zoom-mark,
.close {
  right: 16px;
}
.close {
  top: 10px;
  z-index: 2;
}
.rendered {
  top: 12px;
  bottom: auto;
  left: 12px;
  font-size: 13px;
  padding: 5px 10px;
}
.film {
  display: flex;
  position: relative;
  overflow-x: auto;
  gap: 8px;
  padding: 10px 0 6px;
  scrollbar-width: thin;
  scrollbar-color: #879eae transparent;
}
.film button {
  flex: none;
  width: 88px;
  padding: 2px;
  border: 2px solid transparent;
  border-radius: 5px;
  overflow: hidden;
}
.film img {
  display: block;
  width: 100%;
  height: 56px;
  object-fit: cover;
  border-radius: 2px;
  background: white;
}
.film button[aria-pressed='true'] {
  border-color: #006d70;
}
.film button:focus-visible {
  outline-offset: -2px;
}
dialog {
  margin: auto;
  position: fixed;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  background: #061f30f5;
  overflow: auto;
  border: none;
  padding: calc(74px + env(safe-area-inset-top)) 8px calc(80px + env(safe-area-inset-bottom));
}
dialog::backdrop {
  background: #061f30;
}
dialog .zoom-viewport {
  width: 100%;
  height: 100%;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #a6c4cd #123449;
}
dialog .zoom-viewport:focus-visible {
  outline-color: white;
  outline-offset: -3px;
}
dialog .scale {
  position: absolute;
  top: calc(10px + env(safe-area-inset-top));
  right: 67px;
  display: grid;
  place-items: center;
  min-height: 44px;
  min-width: 44px;
  font-size: 21px;
  color: white;
  border-radius: 4px;
  background: #112f45;
}
dialog .scale[aria-pressed='true'] {
  background: #006369;
}
dialog .close {
  top: calc(10px + env(safe-area-inset-top));
}
dialog .zoom-viewport.enlarged {
  display: flex;
  align-items: flex-start;
  container-type: size;
  cursor: grab;
  user-select: none;
}
dialog .zoom-viewport.enlarged:active {
  cursor: grabbing;
}
dialog .zoom-viewport.enlarged img {
  flex: none;
  max-width: none;
  max-height: none;
  margin: auto;
  width: 225%;
  width: min(225cqw, calc(225cqh * var(--photo-aspect)));
  height: auto;
  aspect-ratio: var(--photo-aspect);
}
dialog img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
dialog .gallery-nav {
  left: 3vw;
  bottom: calc(16px + env(safe-area-inset-bottom));
  background: #133a50;
}
dialog .viewer-title {
  position: absolute;
  inset: calc(16px + env(safe-area-inset-top)) 122px auto 3vw;
  display: grid;
  gap: 4px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.45;
}
.viewer-title span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.viewer-title small {
  color: #b9dddd;
  font-size: 13px;
  font-weight: 500;
}
dialog .ask-photo {
  position: absolute;
  bottom: calc(16px + env(safe-area-inset-bottom));
  right: 3vw;
  min-height: 44px;
  background: var(--orange);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  font-size: 14px;
  gap: 9px;
  font-weight: 640;
  padding: 8px 17px;
}
dialog .ask-photo:hover {
  background: #963308;
}
dialog :is(a, button):focus-visible {
  outline-color: white;
}
@media (max-width: 420px) {
  dialog .ask-photo {
    font-size: 13px;
    gap: 5px;
    padding-inline: 10px;
  }
  dialog .gallery-nav {
    gap: 0;
  }
  dialog .gallery-nav span {
    font-size: 12px;
  }
  dialog .viewer-title {
    font-size: 14px;
  }
}
@media (max-width: 360px) {
  dialog .ask-photo .iconify {
    display: none;
  }
}
@media (max-height: 490px) and (orientation: landscape) {
  dialog {
    padding: 8px 120px 8px 8px;
  }
  dialog .viewer-title {
    display: none;
  }
  dialog .ask-photo {
    right: 8px;
    max-width: 103px;
    line-height: 1.3;
    font-size: 13px;
  }
  dialog .gallery-nav {
    left: 12px;
  }
}
:global(html:has(dialog[open])) {
  overflow: hidden;
}
@media (max-width: 620px) {
  .film button {
    width: 72px;
  }
  .film img {
    height: 44px;
  }
  .gallery-nav {
    bottom: 9px;
    left: 9px;
  }
  .zoom-mark {
    bottom: 9px;
    right: 9px;
  }
}
</style>
