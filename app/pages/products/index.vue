<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { boatTypes, drives, materials, PER_PAGE, titleOf } from '#shared/utils/fleet'
import {
  boatFilters,
  filterQuery,
  matchingBoats,
  matchingGuides,
  quoteFromFilters,
} from '#shared/utils/boatSearch'
import { matchStories, storyPath } from '#shared/utils/publications'
import { pageNumber, paginateProducts, totalPages } from '#shared/utils/catalog'
import { publicRoot, absoluteUrl } from '#shared/utils/seo'
const { t, locale } = useI18n()
const { tr } = useLocalized()
const { items, unit } = useSelection()
const localePath = useLocalePath()
const route = useRoute()
const root = publicRoot(useRuntimeConfig().public.siteUrl)
const {
  filters,
  draft,
  drawer,
  open,
  openDrawer,
  cancelDrawer,
  clearFilters,
  clearSearch,
  bounds,
  input,
  invalid,
  numberError,
  updateLimit,
  resultCount,
  showResults,
  sortBy,
  apply,
} = useCatalogFilters()
const matches = computed(() => matchingBoats(filters.value))
const pages = computed(() => totalPages(matches.value.length, PER_PAGE))
const page = computed(() => Math.min(pageNumber(route.query.page), pages.value))
const pageItems = computed(() => paginateProducts(matches.value, page.value, PER_PAGE))
const { last } = useCatalogReturn()
onBeforeRouteLeave((to) => {
  const target = pageItems.value.find(
    (boat) =>
      boat.slug === to.params.slug &&
      to.path.replace(/^\/zh(?=\/)/, '') === '/products/' + boat.slug,
  )
  const shortlist = to.path === '/shortlist' || to.path === '/zh/shortlist'
  const query = filterQuery(filters.value)
  if (page.value > 1) query.page = String(page.value)
  last.value =
    target || shortlist
      ? { slug: target?.slug || '', query, hash: target ? '#boat-' + target.id : '#catalog-top' }
      : null
})
const guides = computed(() => matchingGuides(filters.value.q))
const stories = computed(() => matchStories(filters.value.q))
const readingCount = computed(() => guides.value.length + stories.value.length)
const readingOnly = computed(
  () => !matches.value.length && readingCount.value > 0 && !applied.value.length,
)
const searchLabel = computed(() => {
  if (!matches.value.length && readingCount.value)
    return t('readingMatches', { count: readingCount.value }, readingCount.value)
  if (!readingCount.value)
    return t('boatResults', { count: matches.value.length }, matches.value.length)
  return t('boatMatches', { count: matches.value.length }, matches.value.length)
})
const suffix = computed(() =>
  page.value > 1
    ? locale.value === 'zh'
      ? ' · 第 ' + page.value + ' 页'
      : ' · Page ' + page.value
    : '',
)
const active = computed(
  () => Object.keys(filterQuery(filters.value)).filter((k) => k !== 'sort').length,
)
const applied = computed(() => {
  const f = filters.value
  const tags: { label: string; key: string; field: keyof typeof f; value?: string }[] = []
  if (f.type)
    tags.push({
      label: tr(boatTypes.find((b) => b.id === f.type)?.name),
      key: 'type',
      field: 'type',
    })
  if (f.only) tags.push({ label: t('boatOnly'), key: 'only', field: 'only' })
  for (const bound of ['min', 'max'] as const) {
    if (!f[bound]) continue
    const n = unit.value === 'ft' ? Number((Number(f[bound]) / 0.3048).toFixed(2)) : f[bound]
    tags.push({
      key: bound,
      field: bound,
      label: (bound === 'min' ? '≥ ' : '≤ ') + n + ' ' + unit.value,
    })
  }
  for (const field of ['materials', 'power'] as const) {
    for (const value of f[field])
      tags.push({
        key: field + '-' + value,
        field,
        value,
        label: tr((field === 'materials' ? materials : drives)[value]),
      })
  }
  return tags
})
function removeApplied({ field, value }: (typeof applied.value)[number]) {
  const next = boatFilters(route.query)
  if (field === 'materials' || field === 'power')
    next[field] = next[field].filter((k) => k !== value)
  else if (field === 'only') next.only = false
  else if (field === 'type' || field === 'min' || field === 'max') next[field] = ''
  return showResults(next)
}
const path = computed(
  () => '/products' + (!active.value && page.value > 1 ? '?page=' + page.value : ''),
)
const absolute = (v: string) => absoluteUrl(root, locale.value, v)
useYachtSeo({
  title: () =>
    tr({
      en: 'Boat catalogue by type, length and hull',
      zh: '船艇目录｜按船型、长度和船体材质选船',
    }) +
    suffix.value +
    ' | KAUP YACHT',
  description: () => t('catalogDesc') + suffix.value,
  path,
  index: () => !active.value && page.value <= pages.value,
  jsonLd: () => ({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: absolute(path.value),
    name: t('catalogTitle') + suffix.value,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: pageItems.value.map((b, i) => ({
        '@type': 'ListItem',
        position: (page.value - 1) * PER_PAGE + i + 1,
        name: titleOf(b, locale.value),
        url: absolute('/products/' + b.slug),
      })),
    },
  }),
})
function toPage(n: number) {
  return {
    path: localePath('/products'),
    query: { ...filterQuery(filters.value), page: n > 1 ? String(n) : undefined },
    hash: '#catalog-top',
  }
}
</script>
<template>
  <div class="container catalogue">
    <div class="page-intro">
      <h1>{{ t(filters.q ? 'siteResults' : 'catalogTitle') }}</h1>
      <p v-if="!filters.q">{{ t('catalogDesc') }}</p>
    </div>
    <div id="catalog-top" tabindex="-1" class="catalog-layout">
      <dialog
        id="filter-drawer"
        ref="drawer"
        class="filter-drawer"
        aria-labelledby="filters-title"
        @cancel.prevent="cancelDrawer"
        @click.self="cancelDrawer"
      />
      <Teleport :to="drawer || 'body'" :disabled="!open">
        <aside id="filters" class="filters" :class="{ expanded: open }">
          <form @submit.prevent="apply()">
            <div class="filter-top">
              <h2 id="filters-title">{{ t('filters') }}</h2>
              <button type="button" class="link-button" @click="clearFilters">
                {{ t('reset') }}
              </button>
              <button
                v-if="open"
                type="button"
                class="cancel-filter"
                :aria-label="t('closeFilters')"
                @click="cancelDrawer"
              >
                <UIcon name="i-lucide-x" aria-hidden="true" />
              </button>
            </div>
            <div class="filter-group">
              <label for="boat-type">{{ t('categoryBoat') }}</label>
              <select id="boat-type" v-model="draft.type">
                <option value="">{{ t('allTypes') }}</option>
                <option v-for="type in boatTypes" :key="type.id" :value="type.id">
                  {{ tr(type.name) }}
                </option>
              </select>
              <label class="check"
                ><input v-model="draft.only" type="checkbox" />{{ t('boatOnly') }}</label
              >
            </div>
            <div class="filter-group">
              <div class="measure-label">
                <strong>{{ t('lengthLabel') }} ({{ unit }})</strong><UnitSwitch v-if="open" />
              </div>
              <div class="range">
                <input
                  v-for="side in bounds"
                  :key="side"
                  type="text"
                  maxlength="16"
                  inputmode="decimal"
                  :aria-label="t('lengthLabel') + ' ' + t(side) + ' ' + unit"
                  :aria-invalid="numberError[side] || invalid === 'badRange'"
                  :aria-describedby="invalid ? 'length-error' : undefined"
                  :placeholder="t(side)"
                  :value="input[side]"
                  @input="updateLimit($event, side)"
                />
              </div>
              <small v-if="invalid" id="length-error" role="alert" class="error">{{
                t(invalid)
              }}</small>
              <small v-else-if="draft.min || draft.max">{{ t('lengthHint') }}</small>
            </div>
            <div class="filter-group">
              <strong>{{ t('boatMaterial') }}</strong>
              <label v-for="(material, k) in materials" :key="k" class="check"
                ><input v-model="draft.materials" type="checkbox" :value="k" />{{
                  tr(material)
                }}</label
              >
            </div>
            <details class="filter-group" :open="!!filters.power.length">
              <summary>{{ t('boatPower') }}</summary>
              <label v-for="(drive, k) in drives" :key="k" class="check"
                ><input v-model="draft.power" type="checkbox" :value="k" />{{ tr(drive) }}</label
              >
            </details>
            <div class="filter-action">
              <button type="submit" class="button dark" :disabled="!!invalid">
                <span aria-live="polite"
                  >{{ t('seeMatches')
                  }}<template v-if="!invalid"> ({{ resultCount }})</template></span
                >
                <UIcon name="i-lucide-arrow-right" aria-hidden="true" />
              </button>
            </div>
          </form>
        </aside>
      </Teleport>
      <section class="catalog-results">
        <div v-if="filters.q" class="search-state">
          <span
            >{{ t('searchButton') }} · <strong>{{ filters.q }}</strong></span
          >
          <button type="button" :aria-label="t('rfqClear')" @click="clearSearch">×</button>
        </div>
        <div v-if="applied.length" class="filter-tags">
          <button
            v-for="tag in applied"
            :key="tag.key"
            type="button"
            :aria-label="t('remove') + ' ' + tag.label"
            @click="removeApplied(tag)"
          >
            {{ tag.label }} <UIcon name="i-lucide-x" aria-hidden="true" />
          </button>
        </div>
        <h2 class="sr-only">{{ searchLabel }}</h2>
        <div class="catalog-toolbar">
          <div class="result-heading">
            <div class="result-count" role="status">
              <strong>{{ searchLabel }}</strong>
              <a v-if="readingCount && matches.length" class="reading-jump" href="#more-matches"
                >{{ t('readingMatches', { count: readingCount }, readingCount) }} ↓</a
              >
            </div>
            <NuxtLink
              v-if="items.length && !readingOnly"
              class="selection-bar"
              :to="localePath('/shortlist')"
            >
              <UIcon name="i-lucide-bookmark-check" aria-hidden="true" />{{
                t(items.length > 1 ? 'compareCount' : 'openSaved', { count: items.length })
              }}
              <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
          <div v-if="!readingOnly" class="catalog-controls">
            <button
              type="button"
              class="filter-toggle"
              :aria-expanded="open"
              aria-controls="filter-drawer"
              aria-haspopup="dialog"
              @click="openDrawer"
            >
              <UIcon name="i-lucide-sliders-horizontal" aria-hidden="true" />{{ t('filters') }}
              <span v-if="applied.length">{{ applied.length }}</span>
            </button>
            <UnitSwitch />
            <label class="order">
              <span class="sr-only">{{ t('sort') }}</span>
              <select :value="filters.sort" @change="sortBy">
                <option value="updated">{{ t('updated') }}</option>
                <option v-if="filters.q" value="relevance">{{ t('relevance') }}</option>
                <option value="length-asc">{{ t('shortestFirst') }}</option>
                <option value="length-desc">{{ t('longestFirst') }}</option>
              </select>
            </label>
          </div>
        </div>
        <div v-if="pageItems.length" class="product-grid decks">
          <ProductCard
            v-for="(product, i) in pageItems"
            :id="'boat-' + product.id"
            :key="product.id"
            :product="product"
            :eager="i < 3"
          />
        </div>
        <nav v-if="pages > 1" class="pagination" :aria-label="t('resultsPages')">
          <NuxtLink v-if="page > 1" rel="prev" :to="toPage(page - 1)" :aria-label="t('previous')"
            >←</NuxtLink
          >
          <NuxtLink
            v-for="n in pages"
            :key="n"
            :to="toPage(n)"
            :class="{ active: n === page }"
            :aria-current="n === page ? 'page' : undefined"
            >{{ n }}</NuxtLink
          >
          <NuxtLink v-if="page < pages" rel="next" :to="toPage(page + 1)" :aria-label="t('next')"
            >→</NuxtLink
          >
        </nav>
        <div v-if="readingCount" id="more-matches" class="results-reading">
          <div v-if="guides.length" class="results-guides panel">
            <h2>{{ t('searchGuides') }}</h2>
            <NuxtLink v-for="g in guides" :key="g.slug" :to="localePath('/knowledge/' + g.slug)"
              >{{ tr(g.title) }} →</NuxtLink
            >
          </div>
          <div v-if="stories.length" class="results-guides panel">
            <h2>{{ t('searchStories') }}</h2>
            <NuxtLink v-for="s in stories" :key="s.slug" :to="localePath(storyPath(s))">
              <span>{{ t('city' in s ? 'navShows' : 'navNews') }}</span>
              {{ tr(s.title) }} →
            </NuxtLink>
          </div>
        </div>
        <div
          v-if="!pageItems.length && !readingOnly"
          class="empty panel"
          :class="{ compact: guides.length || stories.length }"
        >
          <h2>{{ t(filters.q && !applied.length ? 'noModelSearch' : 'catalogEmptyTitle') }}</h2>
          <p v-if="!guides.length && !stories.length">{{ t('catalogEmptyDesc') }}</p>
          <button class="button secondary" type="button" @click="showResults(boatFilters({}))">
            {{ t('catalogResetFilters') }}
          </button>
          <NuxtLink
            class="button"
            :to="{ path: localePath('/rfq'), query: quoteFromFilters(filters) }"
            >{{ t('quoteHelp') }} ↗</NuxtLink
          >
        </div>
        <NuxtLink v-if="readingOnly" class="text-link return-boats" :to="localePath('/products')"
          >{{ t('backBrowse') }} →</NuxtLink
        >
        <div class="supplies">
          <strong>{{ t('otherSupplies') }}</strong>
          <NuxtLink
            v-for="c in ['equipment', 'coatings', 'services']"
            :key="c"
            :to="localePath('/categories/' + c)"
            >{{ tr(categories.find((item) => item.id === c)?.name) }} →</NuxtLink
          >
        </div>
      </section>
    </div>
  </div>
</template>
<style scoped>
.catalogue {
  padding-bottom: 60px;
}
#catalog-top {
  outline: none;
}
.catalog-layout {
  grid-template-columns: 235px minmax(0, 1fr);
}
.catalog-results,
.filters {
  min-width: 0;
}
.catalog-toolbar {
  background: var(--bg);
  border: 0;
  border-radius: 0;
  padding: 0;
  display: flex;
  gap: 12px;
  justify-content: space-between;
  align-items: center;
}
.result-heading,
.result-count,
.catalog-controls,
.measure-label {
  display: flex;
  align-items: center;
  gap: 10px;
}
.result-heading {
  flex: 1;
  flex-wrap: wrap;
  min-height: 44px;
  min-width: 0;
  gap: 4px 16px;
}
.result-count {
  flex-wrap: wrap;
  gap: 0 12px;
}
.result-count strong {
  font-weight: 660;
  font-variant-numeric: tabular-nums;
}
.measure-label {
  justify-content: space-between;
  margin-bottom: 8px;
}
.measure-label strong {
  margin: 0;
}
.catalog-controls {
  flex-shrink: 0;
}
.catalog-controls .order select {
  min-height: 44px;
  width: 159px;
  padding: 7px 10px;
}
.catalog-controls :deep(.units button),
.measure-label :deep(.units button) {
  min-height: 42px;
}
.filter-top h2 {
  font-weight: 650;
  font-size: 17px;
}
.filter-top .link-button {
  margin-left: auto;
}
.filter-action {
  padding-top: 16px;
}
.filter-action .button {
  gap: 10px;
  line-height: 1.4;
}
.filter-action .button .iconify {
  font-size: 16px;
}
.range input[aria-invalid='true'] {
  border-color: #ae4036;
  box-shadow: 0 0 0 1px #ae4036;
}
.catalog-toolbar select,
.filter-group select,
.range input {
  font-size: 14px;
  color: #1b3e51;
}
.filter-group select,
.range input {
  padding: 8px 7px;
}
.filter-group .check {
  font-size: 14px;
  min-height: 36px;
}
.check input {
  min-height: 16px;
  flex: none;
}
.filter-group strong,
.filter-group label:not(.check),
.filter-group summary {
  display: block;
  font-size: 14px;
  font-weight: 650;
  margin-bottom: 8px;
}
.filter-group summary {
  display: list-item;
}
.filter-group small {
  display: block;
  margin-top: 9px;
}
.filters .button {
  display: flex;
  width: 100%;
  padding: 12px 6px;
  font-size: 14px;
}
.filters {
  display: block;
  padding: 19px;
}
.link-button {
  font-size: 14px;
  font-weight: 600;
}
.search-state {
  padding: 8px 15px;
  background: #dae9ed;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  overflow-wrap: anywhere;
  margin: 0 0 17px;
  border-radius: 5px;
}
.search-state button {
  font-size: 22px;
  width: 44px;
  min-height: 38px;
  flex: none;
}
.filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.filter-tags button {
  font-size: 14px;
  font-weight: 600;
  color: #075963;
  background: #e2eff0;
  border: 1px solid #bed9da;
  border-radius: 5px;
  min-height: 38px;
  padding: 6px 10px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.filter-tags button:hover {
  background: #cae6e9;
}
.filter-tags button .iconify {
  width: 16px;
  height: 16px;
}
.empty.compact {
  margin-top: 24px;
  padding: 18px;
  background: transparent;
}
.empty.compact h2 {
  font-size: 18px;
}
.filter-toggle {
  display: none;
}
.empty {
  padding: 35px 16px;
}
.empty a,
.empty button {
  margin: 5px;
}
.selection-bar {
  color: #005e64;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  min-height: 40px;
  font-weight: 650;
  white-space: nowrap;
}
.selection-bar .iconify {
  font-size: 16px;
}
.result-heading .reading-jump {
  margin: 0;
}
.selection-bar:hover,
.supplies a:hover,
.results-guides a:hover {
  text-decoration: underline;
}
.supplies {
  display: flex;
  gap: 10px 19px;
  flex-wrap: wrap;
  margin-top: 20px;
  padding: 23px 0;
  border-top: 1px solid var(--line);
}
.supplies a,
.results-guides a {
  color: var(--ocean);
  font-weight: 580;
}
.reading-jump,
.return-boats {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  margin: 0 12px;
  font-size: 14px;
  color: var(--ocean);
  font-weight: 650;
}
.return-boats {
  margin: 20px 0 0;
}
.results-reading {
  scroll-margin-top: 24px;
}
.results-guides span {
  display: block;
  font-size: 13px;
  color: #486172;
  font-weight: 500;
  margin-bottom: 4px;
}
.results-guides a + a {
  border-top: 1px solid #dbe7ed;
}
.results-guides {
  margin-top: 20px;
}
.results-guides a {
  display: block;
  padding: 12px 0;
}
@media (max-width: 1100px) {
  .catalog-layout {
    grid-template-columns: 215px minmax(0, 1fr);
    gap: 16px;
  }
  .catalog-layout .decks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
}
@media (min-width: 861px) and (min-height: 640px) {
  .filters {
    position: sticky;
    top: 12px;
    max-height: calc(100dvh - 24px);
    overflow-y: auto;
    padding-bottom: 0;
    scrollbar-width: thin;
    scroll-padding-bottom: 92px;
  }
  .filter-action {
    position: sticky;
    bottom: 0;
    background: white;
    padding: 14px 0 16px;
    box-shadow: 0 -1px var(--line);
  }
}
.filter-drawer {
  background: #fff;
  border: 0;
  color: var(--ink);
  inset: auto 0 0 auto;
  width: min(100%, 440px);
  max-width: none;
  padding: 0;
  margin: 0;
  max-height: 100dvh;
  border-radius: 16px 16px 0 0;
  overscroll-behavior: contain;
}
.filter-drawer::backdrop {
  background: #061e30a8;
}
:global(html:has(.filter-drawer[open])) {
  overflow: hidden;
}
.filter-drawer .filters {
  background: #fff;
  display: block;
  border: 0;
  padding: 0;
}
.filter-drawer form {
  max-height: min(93dvh, 850px);
  display: flex;
  flex-direction: column;
  overflow: auto;
  overscroll-behavior: contain;
  scroll-padding-block: 75px 105px;
}
.filter-drawer form > * {
  flex-shrink: 0;
}
.filter-drawer .filter-top,
.filter-drawer .filter-action {
  position: sticky;
  z-index: 1;
  background: white;
  padding: 10px 20px;
  line-height: 1.45;
}
.filter-drawer .filter-top {
  top: 0;
  gap: 10px;
}
.filter-drawer .filter-top h2 {
  font-size: 20px;
  letter-spacing: -0.025em;
}
.filter-drawer .cancel-filter {
  font-size: 22px;
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  margin-right: -12px;
}
.filter-drawer .filter-group {
  margin-inline: 20px;
  padding-block: 15px;
}
.filter-drawer .check,
.filter-drawer summary {
  font-size: 15px;
  min-height: 44px;
}
.filter-drawer .filter-group summary {
  margin: 0;
  line-height: 44px;
}
.filter-drawer .check input {
  width: 18px;
  height: 18px;
  margin-right: 2px;
}
.filter-drawer .filter-group select,
.filter-drawer .range input {
  font-size: 16px;
  padding-inline: 12px;
}
.filter-drawer .filter-action {
  bottom: 0;
  padding-bottom: calc(14px + env(safe-area-inset-bottom));
  box-shadow: 0 -1px var(--line);
}
.filter-drawer .filter-action .button {
  min-height: 50px;
  font-size: 16px;
}
@media (max-width: 860px) {
  .catalog-layout {
    display: block;
  }
  .catalog-layout > .filters {
    display: none;
  }
  .catalog-results {
    width: 100%;
  }
  .catalog-toolbar {
    display: flex;
    flex-direction: column-reverse;
    align-items: stretch;
    gap: 4px;
    margin-bottom: 10px;
    padding-top: 7px;
    padding-bottom: 3px;
    border-bottom: 1px solid var(--line);
  }
  .result-heading {
    justify-content: space-between;
    min-height: 40px;
    gap: 0 6px;
  }
  .catalog-controls {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1.18fr);
    gap: 8px;
  }
  .catalog-controls .order {
    min-width: 0;
  }
  .catalog-controls .order select {
    font-size: 14px;
    padding-inline: 6px;
    display: block;
    width: 100%;
  }
  .filter-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background: white;
    min-height: 44px;
    font-size: 14px;
    font-weight: 630;
    border: 1px solid #c4d4dc;
    border-radius: 5px;
    color: var(--navy);
  }
  .filter-toggle .iconify {
    font-size: 16px;
  }
  .filter-toggle span:not(.iconify) {
    display: grid;
    place-items: center;
    font-size: 12px;
    width: 19px;
    height: 19px;
    border-radius: 50%;
    background: var(--ocean);
    color: white;
  }
  .filter-tags {
    margin-bottom: 6px;
  }
  .catalogue .page-intro p {
    font-size: 14px;
    line-height: 1.55;
  }
  .catalogue .page-intro {
    padding: 20px 0 9px;
  }
  .pagination {
    gap: 4px;
  }
  .pagination a {
    padding: 8px 6px;
    display: grid;
    place-items: center;
    min-width: 34px;
  }
}
@media (max-width: 860px) and (min-height: 560px) {
  :global(html:has(.catalogue)) {
    scroll-padding-top: 0;
  }
  .catalog-toolbar {
    position: sticky;
    z-index: 8;
    top: 0;
  }
  .catalog-results :deep(.vessel-card),
  .catalog-results :deep(.vessel-card :is(button, a)),
  .results-reading {
    scroll-margin-top: 114px;
  }
}
@media (max-width: 600px) {
  .catalog-layout .decks {
    grid-template-columns: minmax(0, 1fr);
  }
  .result-count {
    font-size: 14px;
  }
}
@media (max-width: 370px) {
  .catalog-controls {
    gap: 5px;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1.25fr);
  }
  .catalog-controls .order select {
    font-size: 13px;
    padding-inline: 3px;
  }
  .catalog-controls :deep(.units button) {
    min-width: 36px;
    padding-inline: 7px;
  }
  .filter-toggle {
    font-size: 13px;
    gap: 4px;
  }
  .filter-toggle:has(span:not(.iconify)) .iconify {
    display: none;
  }
}
</style>
