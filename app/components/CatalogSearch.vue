<script setup lang="ts">
import { boatFilters, matchingBoats, matchingGuides } from '#shared/utils/boatSearch'
import { matchStories, storyPath } from '#shared/utils/publications'
import { titleOf, coverOf, typeOfBoat, lengthOf } from '#shared/utils/fleet'
const { t, locale } = useI18n()
const { tr } = useLocalized()
const { unit } = useSelection()
const localePath = useLocalePath()
const route = useRoute()
const input = ref<HTMLInputElement>()
const root = ref<HTMLFormElement>()
defineExpose({ focusInput: () => input.value?.focus({ preventScroll: true }) })
const emit = defineEmits<{ picked: [] }>()
const activeIndex = ref(-1)
const expanded = ref(false)
const composing = ref(false)
const query = ref('')
const term = computed(() => query.value.trim().slice(0, 100))
const open = computed(() => expanded.value && !composing.value && term.value.length > 0)
type Hit = { title: string; label: string; path: string; image?: string }
const options = computed<Hit[]>(() => {
  if (!open.value) return []
  const q = term.value
  const boats = matchingBoats(boatFilters({ q }))
    .slice(0, 3)
    .map((boat) => ({
      title: titleOf(boat, locale.value),
      path: '/products/' + boat.slug,
      image: coverOf(boat),
      label: [tr(typeOfBoat(boat)), lengthOf(boat, unit.value)].filter(Boolean).join(' · '),
    }))
  const guides = matchingGuides(q)
    .slice(0, 2)
    .map((g) => ({
      title: tr(g.title),
      path: '/knowledge/' + g.slug,
      label: t('siteNavKnowledge'),
    }))
  const stories = matchStories(q)
    .slice(0, 2)
    .map((s) => ({
      title: tr(s.title),
      path: storyPath(s),
      label: t('city' in s ? 'navShows' : 'navNews'),
    }))
  return [...boats, ...guides, ...stories].slice(0, 5)
})
function close() {
  expanded.value = false
  activeIndex.value = -1
}
function finishComposition() {
  composing.value = false
  show()
}
function show() {
  expanded.value = true
  activeIndex.value = -1
}
watch(
  () => route.fullPath,
  () => {
    close()
    query.value =
      typeof route.query.q === 'string' && route.path === localePath('/products')
        ? route.query.q.slice(0, 100)
        : ''
  },
  { immediate: true },
)
function outside(e: Event) {
  if (e.target instanceof Node && !root.value?.contains(e.target)) close()
}
onMounted(() => {
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)
  window.addEventListener('pageshow', close)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('focusin', outside)
  window.removeEventListener('pageshow', close)
})
async function down(event: KeyboardEvent) {
  if (event.isComposing || composing.value) return
  if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    close()
    return
  }
  if (event.key === 'Tab') {
    close()
    return
  }
  if (!term.value || !['ArrowUp', 'ArrowDown'].includes(event.key)) return
  event.preventDefault()
  expanded.value = true
  const step = event.key === 'ArrowUp' ? -1 : 1
  const total = options.value.length
  if (!total) return
  activeIndex.value =
    activeIndex.value < 0 ? (step > 0 ? 0 : total - 1) : (activeIndex.value + step + total) % total
  await nextTick()
  document.getElementById('suggest-' + activeIndex.value)?.scrollIntoView({ block: 'nearest' })
}
function submit(hit?: Hit) {
  if (composing.value) return
  const q = term.value
  close()
  input.value?.blur()
  emit('picked')
  if (hit) return navigateTo(localePath(hit.path))
  return navigateTo({ path: localePath('/products'), query: q ? { q } : {} })
}
</script>
<template>
  <form
    ref="root"
    class="header-search catalogue-search"
    role="search"
    :aria-label="t('siteSearchLabel')"
    :action="localePath('/products')"
    @submit.prevent="submit(options[activeIndex])"
  >
    <label class="sr-only" for="global-search">{{ t('siteSearchLabel') }}</label>
    <input
      id="global-search"
      ref="input"
      v-model="query"
      name="q"
      maxlength="100"
      type="text"
      inputmode="search"
      autocomplete="off"
      enterkeyhint="search"
      role="combobox"
      aria-autocomplete="list"
      :aria-expanded="open"
      aria-controls="catalogue-suggestions"
      :aria-activedescendant="activeIndex >= 0 ? 'suggest-' + activeIndex : undefined"
      :placeholder="t('siteSearchPlaceholder')"
      @input="show"
      @focus="show"
      @click="show"
      @keydown="down"
      @compositionstart="composing = true"
      @compositionend="finishComposition"
    />
    <button type="submit" @pointerdown="activeIndex = -1">{{ t('searchButton') }}</button>
    <div v-show="open" class="suggestions">
      <div id="catalogue-suggestions" role="listbox" :aria-label="t('quickSearch')">
        <div
          v-for="(hit, i) in options"
          :id="'suggest-' + i"
          :key="hit.path"
          role="option"
          :aria-selected="activeIndex === i"
          @mousedown.prevent
          @click="submit(hit)"
        >
          <img v-if="hit.image" v-bind="mediaSize(hit.image, '72px')" :src="hit.image" alt="" />
          <span v-else class="result-mark"
            ><UIcon
              :name="
                hit.path.startsWith('/exhibitions/')
                  ? 'i-lucide-calendar-days'
                  : 'i-lucide-book-open'
              "
              aria-hidden="true"
          /></span>
          <span class="suggest-copy"
            ><small>{{ hit.label }}</small
            ><strong>{{ hit.title }}</strong></span
          >
          <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
        </div>
      </div>
      <p v-if="!options.length" class="no-match">{{ t('searchTryCode') }}</p>
      <NuxtLink
        class="suggest-more"
        :to="{ path: localePath('/products'), query: { q: term } }"
        @click="close"
      >
        {{ t('showSearch') }} <strong>{{ term }}</strong> →
      </NuxtLink>
    </div>
    <span role="status" class="sr-only">{{
      open ? t('matchHints', { count: options.length }, options.length) : ''
    }}</span>
  </form>
</template>
<style scoped>
.header-search.catalogue-search {
  min-width: 0;
  overflow: visible;
  position: relative;
  border-radius: 5px;
}
.catalogue-search input {
  width: 0;
  border-radius: 4px 0 0 4px;
}
.catalogue-search button {
  border-radius: 0 4px 4px 0;
}
.catalogue-search:focus-within {
  border-color: var(--ocean);
  box-shadow: 0 0 0 3px #006c7214;
}
.catalogue-search input {
  border-radius: 4px 0 0 4px;
  font-size: 16px;
}
.catalogue-search input:focus {
  outline: none;
  background: #fff;
}
.catalogue-search button[type='submit'] {
  border-radius: 0 4px 4px 0;
}
.catalogue-search button:hover {
  background: #035f68;
}
.suggestions {
  z-index: 85;
  position: absolute;
  inset: calc(100% + 6px) -1px auto;
  background: #fff;
  border: 1px solid #bfd3da;
  border-radius: 7px;
  box-shadow: 0 17px 46px #09263824;
  max-height: min(59dvh, 454px);
  overflow: auto;
  overscroll-behavior: contain;
}
.suggestions [role='option'] {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr) 20px;
  align-items: center;
  gap: 13px;
  padding: 12px 15px;
  cursor: pointer;
  color: var(--ink);
  border-bottom: 1px solid #e4edf0;
}
.suggestions [role='option']:hover,
.suggestions [aria-selected='true'] {
  background: #eff7f7;
  box-shadow: inset 3px 0 var(--ocean);
}
.suggestions img,
.result-mark {
  width: 72px;
  height: 48px;
  object-fit: cover;
  border-radius: 4px;
}
.result-mark {
  display: grid;
  place-items: center;
  background: #e6f1f2;
  color: var(--ocean);
  font-size: 23px;
}
.suggest-copy {
  display: grid;
  line-height: 1.42;
  gap: 2px;
}
.suggest-copy strong {
  font-weight: 620;
  font-size: 14px;
  overflow-wrap: anywhere;
}
.suggest-copy small {
  font-size: 12px;
  color: var(--ocean);
  font-weight: 600;
}
.suggest-more,
.no-match {
  display: block;
  padding: 14px 17px;
  font-size: 14px;
  color: var(--ocean);
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.no-match {
  color: #415c6e;
  margin: 0;
  padding-bottom: 2px;
}
.suggest-more {
  background: #f3f7f8;
}
.suggest-more:hover {
  text-decoration: underline;
}
@media (max-width: 620px) {
  .suggestions {
    max-height: min(48dvh, 355px);
  }
  .suggestions [role='option'] {
    grid-template-columns: 55px minmax(0, 1fr) 14px;
    gap: 9px;
    padding: 10px;
  }
  .suggestions img,
  .result-mark {
    width: 55px;
    height: 42px;
  }
  .suggest-copy strong {
    font-size: 13px;
  }
  .suggest-copy small {
    font-size: 11px;
  }
}
</style>
