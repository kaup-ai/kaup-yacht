<script setup lang="ts">
import { worksheet, evaluateSheet } from '#shared/utils/worksheets'
const props = defineProps<{ slug: string }>()
const { tr } = useLocalized()
const { t } = useI18n()
const localePath = useLocalePath()
const sheet = computed(() => worksheet(props.slug))
const drafts = useState<Record<string, string[]>>('guide-inputs', () => ({}))
const transfers = useState<Record<string, string[]>>('guide-transfers', () => ({}))
watch(
  () => props.slug,
  (slug) => {
    drafts.value[slug] ??= sheet.value?.fields.map(() => '') ?? []
  },
  { immediate: true, flush: 'sync' },
)
const entries = computed(() => drafts.value[props.slug]!)
const preview = ref(false)
const cells = computed(() =>
  preview.value ? sheet.value?.fields.map((f) => f.example) || [] : entries.value,
)
const output = computed(() => evaluateSheet(props.slug, cells.value))
function clear() {
  preview.value = false
  drafts.value[props.slug] = sheet.value?.fields.map(() => '') ?? []
  document.getElementById('sheet-0')?.focus()
}
function useFigures() {
  if (!output.value.inputs || preview.value) return
  transfers.value[props.slug] = [...entries.value]
  return navigateTo({ path: localePath('/rfq'), query: { guide: props.slug, worksheet: '1' } })
}
</script>

<template>
  <section v-if="sheet" id="worksheet" class="worksheet" aria-labelledby="sheet-title">
    <h2 id="sheet-title">
      <UIcon name="i-lucide-calculator" aria-hidden="true" />{{ tr(sheet.title) }}
    </h2>
    <p class="sheet-intro">{{ t('sheetHint') }}</p>
    <div class="inputs">
      <label v-for="(field, i) in sheet.fields" :key="i">
        <span>{{ tr(field.label) }}</span>
        <input
          :id="'sheet-' + i"
          v-model="entries[i]"
          type="text"
          :inputmode="field.kind === 'count' ? 'numeric' : 'decimal'"
          maxlength="10"
          autocomplete="off"
          :placeholder="field.example"
          @input="preview = false"
        />
      </label>
    </div>
    <div class="actions">
      <button
        v-if="!entries.some((v) => v.trim())"
        type="button"
        class="lined"
        :aria-pressed="preview"
        @click="preview = !preview"
      >
        {{ t('sheetExample') }}
      </button>
      <button v-if="preview || entries.some(Boolean)" type="button" class="lined" @click="clear">
        {{ t('sheetClear') }}
      </button>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p v-if="output.error" class="error">{{ tr(output.error) }}</p>
      <template v-else-if="output.result">
        <p v-if="preview" class="example">{{ t('sheetSampleOnly') }}</p>
        <dl>
          <div v-for="row in output.result" :key="row.label.en">
            <dt>{{ tr(row.label) }}</dt>
            <dd>{{ row.value }}</dd>
          </div>
        </dl>
      </template>
      <p v-else-if="entries.some(Boolean)" class="hint">{{ t('sheetSteps') }}</p>
    </div>
    <p class="hint">{{ tr(sheet.note) }}</p>
    <div v-if="!preview && output.inputs" class="share-results">
      <button type="button" class="button" @click="useFigures">{{ t('sheetTransfer') }} ↗</button>
      <p>{{ t('sheetInfo') }}</p>
    </div>
  </section>
</template>

<style scoped>
.worksheet {
  margin: 30px 0 12px;
  background: #fff;
  border: 1px solid #cadae0;
  border-top: 3px solid #006c72;
  padding: clamp(16px, 3vw, 29px);
  scroll-margin-top: 20px;
  color: #133246;
}
h2 {
  display: flex;
  gap: 12px;
  align-items: center;
  font-size: clamp(20px, 2vw, 24px);
  font-weight: 650;
  line-height: 1.32;
}
h2 .iconify {
  color: #006c72;
  flex-shrink: 0;
}
.worksheet p {
  font-size: 14px;
  line-height: 1.6;
  margin-top: 10px;
}
.sheet-intro,
.hint,
.share-results p {
  color: #496274;
}
.inputs,
dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin: 19px 0 0;
}
label {
  font-size: 14px;
  font-weight: 580;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
}
input {
  width: 100%;
  padding: 10px 12px;
  font-size: 16px;
  min-height: 45px;
  border: 1px solid #adc3cf;
  background: white;
  border-radius: 4px;
  font-variant-numeric: tabular-nums;
}
.actions {
  display: flex;
  align-items: center;
  gap: 20px;
}
.lined {
  color: #00666b;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 620;
}
dl {
  margin: 8px 0 14px;
  gap: 0;
  background: #eaf3f4;
}
dl div {
  padding: 13px 14px;
  border-bottom: 1px solid white;
}
dt {
  font-size: 14px;
}
dd {
  font-size: 20px;
  font-variant-numeric: tabular-nums;
  font-weight: 650;
}
.example {
  color: #814009;
}
.share-results {
  margin-top: 20px;
}
@media (max-width: 600px) {
  .inputs {
    gap: 13px 12px;
  }
  label,
  dt {
    font-size: 13px;
  }
  .button {
    width: 100%;
  }
  dd {
    font-size: 17px;
  }
}
@media print {
  .actions,
  .share-results {
    display: none;
  }
  .worksheet {
    break-inside: avoid;
  }
}
</style>
