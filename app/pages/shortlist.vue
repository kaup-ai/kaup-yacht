<script setup lang="ts">
import { titleOf, coverOf, isSeries, validQuantity, referenceCode } from '#shared/utils/fleet'
import { comparisonRows, confirmationRequest } from '#shared/utils/comparison'
const { selected, toggle, setQuantity, quantities, unit, ready, inMemoryOnly } = useSelection()
const localePath = useLocalePath()
const { location: backToResults } = useCatalogReturn()
const { t, locale } = useI18n()
useYachtSeo({
  title: () => t('selectedListTitle') + ' | KAUP YACHT',
  description: () => t('selectedListDesc'),
  path: '/shortlist',
  index: false,
})
const boats = computed(() => selected.value.map((s) => s.boat))
const request = computed(() => confirmationRequest(boats.value))
const allRows = computed(() => comparisonRows(boats.value, locale.value, unit.value))
const diff = ref(false)
const rows = computed(() =>
  diff.value && boats.value.length > 1
    ? allRows.value.filter((row) => row.different)
    : allRows.value,
)
const scroller = ref<HTMLElement>()
const tableHead = ref<HTMLTableSectionElement>()
const labelStrip = ref<HTMLDivElement>()
const widths = ref<number[]>([])
const fixedCodes = ref(false)
const invalidQuantity = computed(() =>
  boats.value.some((b) => !validQuantity(quantities.value[b.id])),
)
let visibleHead: IntersectionObserver | undefined
function measureColumns() {
  const headings = tableHead.value?.querySelectorAll('th')
  if (headings) widths.value = Array.from(headings, (cell) => cell.getBoundingClientRect().width)
  void nextTick(measure)
}
const canScrollLeft = ref(false)
const canScrollRight = ref(false)
function measure() {
  const el = scroller.value
  if (!el) return
  if (labelStrip.value) labelStrip.value.scrollLeft = el.scrollLeft
  canScrollLeft.value = el.scrollLeft > 2
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 2
}
function slide(direction: number) {
  const el = scroller.value
  if (!el) return
  const size = el.querySelector('thead th:nth-child(2)')?.getBoundingClientRect().width
  el.scrollBy({
    left: direction * (size || 230),
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
let sizes: ResizeObserver | undefined
watch(
  scroller,
  (el) => {
    if (!import.meta.client) return
    sizes?.disconnect()
    visibleHead?.disconnect()
    if (!el || !tableHead.value) return
    if ('ResizeObserver' in window) {
      sizes = new ResizeObserver(measureColumns)
      sizes.observe(el)
      sizes.observe(tableHead.value)
    }
    if ('IntersectionObserver' in window) {
      visibleHead = new IntersectionObserver(([header]) => {
        fixedCodes.value = !!header && header.boundingClientRect.bottom <= 0
      })
      visibleHead.observe(tableHead.value)
    }
    measureColumns()
  },
  { flush: 'post' },
)
watch(
  [() => boats.value.length, rows],
  () => {
    if (boats.value.length <= 1) diff.value = false
    measureColumns()
  },
  { flush: 'post' },
)
onBeforeUnmount(() => {
  sizes?.disconnect()
  visibleHead?.disconnect()
})
function updateQty(id: string, event: Event) {
  const input = event.target as HTMLInputElement
  setQuantity(id, input.value === '' ? '' : input.valueAsNumber)
}
function printView() {
  window.print()
}
</script>
<template>
  <div class="container comparison">
    <div class="page-intro">
      <h1>{{ t('selectedListTitle') }}</h1>
      <p>{{ t('selectedListDesc') }}</p>
    </div>
    <p v-if="inMemoryOnly" role="alert">{{ t('unsavedHint') }}</p>
    <p v-if="!ready" role="status">{{ t('loadingShortlist') }}</p>
    <div v-else-if="!selected.length" class="empty panel">
      <h2>{{ t('noneSaved') }}</h2>
      <p>{{ t('saveHint') }}</p>
      <NuxtLink class="button" :to="backToResults('')">{{ t('backBrowse') }} →</NuxtLink>
    </div>
    <template v-else>
      <div class="compare-controls">
        <UnitSwitch />
        <NuxtLink :to="backToResults('')">{{ t('backBrowse') }}</NuxtLink>
        <button class="print-button" type="button" @click="printView">{{ t('printList') }}</button>
        <NuxtLink class="button" :to="{ path: localePath('/rfq'), query: { list: '1' } }"
          >{{ t('quoteList') }} ({{ selected.length }}) →</NuxtLink
        >
      </div>
      <div class="table-options no-print">
        <button
          v-if="boats.length > 1"
          class="diff"
          :aria-pressed="diff"
          type="button"
          aria-controls="compare"
          @click="diff = !diff"
        >
          <span aria-hidden="true"><UIcon v-if="diff" name="i-lucide-check" /></span>
          {{ t('diffOnly') }}
        </button>
        <span role="status">{{
          t('compareFacts', { n: rows.length, total: allRows.length })
        }}</span>
        <div v-if="canScrollLeft || canScrollRight" class="pan">
          <span>{{ t('compareSwipe') }}</span>
          <button
            type="button"
            :aria-label="t('comparePrev')"
            :disabled="!canScrollLeft"
            @click="slide(-1)"
          >
            <UIcon name="i-lucide-chevron-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            :aria-label="t('compareNext')"
            :disabled="!canScrollRight"
            @click="slide(1)"
          >
            <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p v-if="invalidQuantity" id="compare-error" class="error" role="alert">
        {{ t('rfqBadQty') }}
      </p>
      <div class="compare-matrix">
        <div class="reference-bar no-print" :class="{ visible: fixedCodes }" aria-hidden="true">
          <div ref="labelStrip" class="code-strip">
            <span :style="{ width: widths[0] ? widths[0] + 'px' : undefined }">{{
              t('boatModel')
            }}</span>
            <span
              v-for="(boat, i) in boats"
              :key="boat.id"
              :style="{ width: widths[i + 1] ? widths[i + 1] + 'px' : undefined }"
              >{{ referenceCode(boat) }}</span
            >
          </div>
        </div>
        <div
          id="compare"
          ref="scroller"
          class="compare-scroll"
          role="region"
          :aria-label="t('selectedListTitle')"
          tabindex="0"
          @scroll.passive="measure"
        >
          <table>
            <caption class="sr-only">
              {{
                t('selectedListTitle')
              }}
            </caption>
            <thead ref="tableHead">
              <tr>
                <th scope="col">{{ t('boatModel') }}</th>
                <th v-for="{ boat } in selected" :key="boat.id" scope="col">
                  <NuxtLink :to="localePath('/products/' + boat.slug)">
                    <img :src="coverOf(boat)" alt="" v-bind="mediaSize(coverOf(boat), '240px')" />
                    {{ titleOf(boat, locale) }}</NuxtLink
                  >
                  <button
                    type="button"
                    :aria-label="t('removeItem') + ' ' + titleOf(boat, locale)"
                    @click="toggle(boat.id)"
                  >
                    {{ t('removeItem') }}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{{ t('quantity') }}</th>
                <td v-for="{ boat } in selected" :key="boat.id">
                  <input
                    :value="quantities[boat.id]"
                    :aria-invalid="!validQuantity(quantities[boat.id])"
                    :aria-describedby="
                      validQuantity(quantities[boat.id]) ? undefined : 'compare-error'
                    "
                    type="number"
                    inputmode="numeric"
                    min="1"
                    max="9999"
                    :aria-label="t('quantity') + ' ' + titleOf(boat, locale)"
                    @input="updateQty(boat.id, $event)"
                  />
                </td>
              </tr>
              <tr v-for="row in rows" :key="row.key" :data-field="row.key">
                <th scope="row">{{ t(row.key) }}</th>
                <td v-for="(cell, i) in row.cells" :key="i">
                  <template v-if="cell.value">
                    <small v-if="cell.basis && cell.basis !== t(row.key)">{{ cell.basis }}</small>
                    <span>{{ cell.value }}</span>
                  </template>
                  <span v-else class="muted">{{ t('noSpec') }}</span>
                </td>
              </tr>
              <tr v-if="!rows.length">
                <td :colspan="boats.length + 1">{{ t('noDifferences') }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p class="muted">{{ t('compareSource') }} {{ t('compareCaveat') }}</p>
      <p v-if="selected.some((s) => isSeries(s.boat))" class="muted">{{ t('seriesNote') }}</p>
      <div class="compare-controls">
        <NuxtLink
          v-if="request"
          class="ask-missing"
          :to="{ path: localePath('/rfq'), query: { list: '1', ask: 'confirm' } }"
          >{{ t('compareMissing') }} ↗</NuxtLink
        >
        <NuxtLink class="button" :to="{ path: localePath('/rfq'), query: { list: '1' } }"
          >{{ t('quoteList') }} →</NuxtLink
        >
      </div>
    </template>
  </div>
</template>
<style scoped>
.comparison {
  padding-bottom: 72px;
}
.compare-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: center;
  margin: 0 0 24px;
}
.compare-controls a:not(.button),
.print-button,
th button {
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  color: #04686c;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.compare-controls .button {
  margin-left: auto;
}
.table-options,
.pan,
.table-options button,
.diff span {
  display: flex;
  align-items: center;
  gap: 10px;
}
.table-options {
  min-height: 50px;
  color: #506779;
  font-size: 13px;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 0 16px;
  margin: 0 0 9px;
}
.table-options button {
  min-height: 44px;
  font-size: 14px;
  font-weight: 620;
  color: var(--navy);
}
.diff span {
  border: 1px solid #7896a4;
  border-radius: 4px;
  width: 19px;
  height: 19px;
  justify-content: center;
}
.diff[aria-pressed='true'] span {
  color: white;
  border-color: #006569;
  background: #006569;
}
.pan {
  margin-left: auto;
  gap: 5px;
}
.pan button {
  justify-content: center;
  width: 44px;
  border: 1px solid var(--line);
  background: white;
  font-size: 20px;
  border-radius: 5px;
}
.pan button:disabled {
  opacity: 0.5;
}
.pan span {
  margin-right: 10px;
}
td small {
  display: block;
  color: #486576;
  font-size: 13px;
  line-height: 1.4;
  margin-bottom: 0.22em;
}
td .muted {
  font-size: 0.9em;
}
.comparison p.muted {
  font-size: 14px;
  line-height: 1.7;
}
.compare-scroll {
  overflow: auto;
  background: white;
  border: 1px solid #cfdee3;
  border-radius: 7px;
}
table {
  width: 100%;
  text-align: left;
  font-size: 15px;
  color: #18364b;
  line-height: 1.6;
  font-variant-numeric: tabular-nums;
}
th,
td {
  vertical-align: top;
  border-bottom: 1px solid #d6e1e5;
  padding: 16px;
  min-width: 230px;
  max-width: 320px;
  overflow-wrap: anywhere;
}
tr th:first-child {
  position: sticky;
  left: 0;
  background: #f5f9fa;
  min-width: 155px;
  width: 155px;
  font-weight: 600;
  border-right: 1px solid #d6e1e5;
}
th img {
  width: 100%;
  max-width: 260px;
  aspect-ratio: 1.65;
  height: auto;
  object-fit: cover;
  margin-bottom: 12px;
  border-radius: 4px;
}
th button {
  display: flex;
}
td input {
  width: 90px;
  padding: 9px;
  border: 1px solid #afc3ce;
  border-radius: 5px;
  color: #17374b;
  font-size: 16px;
}
.comparison p.muted {
  margin: 20px 0;
}
@media (max-width: 700px) {
  .table-options {
    gap: 0 10px;
  }
  .table-options .pan span {
    max-width: 160px;
    line-height: 1.4;
  }
  .pan {
    width: 100%;
    margin-left: 0;
    justify-content: flex-end;
  }
  .pan span {
    margin-right: auto;
  }
  .table-options button {
    font-size: 13px;
  }
  td small {
    font-size: 12px;
  }
  .compare-controls .button {
    width: 100%;
  }
  .print-button {
    display: none;
  }
  tr th:first-child {
    min-width: 76px;
    width: 76px;
    font-size: 12px;
  }
  th,
  td {
    padding: 8px 6px;
    min-width: max(101px, calc((100vw - 114px) / 2));
    font-size: 13px;
    word-break: normal;
  }
  td input {
    max-width: 72px;
  }
  .compare-scroll thead a {
    display: block;
    font-size: 13px;
    line-height: 1.42;
  }
  th img {
    object-fit: contain;
    background: #edf4f6;
  }
  th button {
    font-size: 13px;
    min-height: 40px;
    align-items: center;
  }
  .compare-scroll {
    scrollbar-width: thin;
    overscroll-behavior-x: contain;
  }
  .compare-scroll table {
    border-collapse: separate;
    border-spacing: 0;
  }
}
@media print {
  .compare-controls,
  th button {
    display: none;
  }
  .compare-scroll {
    overflow: visible;
  }
  table {
    table-layout: fixed;
    font-size: 9pt;
  }
  th,
  td,
  tr th:first-child {
    position: static;
    width: auto;
    min-width: 0;
    padding: 5px;
  }
  td input {
    width: 100%;
    border: none;
  }
}
.compare-matrix {
  position: relative;
  min-width: 0;
}
.reference-bar {
  position: sticky;
  top: 0;
  height: 0;
  pointer-events: none;
  visibility: hidden;
  z-index: 6;
}
.reference-bar.visible {
  visibility: visible;
}
.code-strip {
  display: flex;
  overflow: hidden;
  margin: 0 1px;
  color: white;
  background: #103248;
  box-shadow: 0 3px 12px #05182b16;
  font-size: 14px;
  line-height: 1.28;
  font-weight: 620;
}
.code-strip span {
  display: flex;
  align-items: center;
  flex: none;
  padding: 12px 16px;
  min-height: 44px;
  overflow-wrap: anywhere;
}
.code-strip span:first-child {
  position: sticky;
  left: 0;
  color: #bce9ec;
  background: #103248;
  border-right: 1px solid #346074;
}
.compare-scroll input {
  scroll-margin-top: 64px;
}
.compare-scroll input[aria-invalid='true'] {
  border: 2px solid var(--danger);
  background: #fff8f6;
}
#compare-error {
  font-size: 14px;
  color: var(--danger);
  padding: 5px 0;
  margin: 0 0 10px;
}
@media (max-width: 700px) {
  .code-strip span {
    padding: 9px 6px;
    font-size: 12px;
  }
  .compare-scroll input {
    scroll-margin-left: 76px;
  }
}
</style>
