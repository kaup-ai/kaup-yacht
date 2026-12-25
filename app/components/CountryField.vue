<script setup lang="ts">
import { countryCodes, buyerCountry } from '#shared/utils/buyerCountry'
const model = defineModel<string>({ required: true })
defineProps<{ error?: string }>()
const { locale, t } = useI18n()
const detected = useState('country-hint', () => '')
const edited = useState('country-picked', () => false)
const interacting = ref(false)
const searchOptions = computed(() => ({
  placeholder: t('countrySearch'),
  'aria-label': t('countrySearch'),
  class: 'text-base',
}))
const choices = computed(() => {
  const names = new Intl.DisplayNames([locale.value === 'zh' ? 'zh-CN' : 'en'], { type: 'region' })
  const english = new Intl.DisplayNames(['en'], { type: 'region' })
  const collator = new Intl.Collator(locale.value)
  return countryCodes
    .map((code) => {
      const flag = String.fromCodePoint(
        ...Array.from(code, (ch) => 0x1f1e6 + ch.charCodeAt(0) - 65),
      )
      const name = names.of(code) || code
      const alias = code === 'US' ? 'USA' : code === 'GB' ? 'UK' : code === 'AE' ? 'UAE' : ''
      return {
        code,
        name,
        label: flag + '  ' + name,
        search: [english.of(code), code, alias].join(' '),
      }
    })
    .sort((a, b) => collator.compare(a.name, b.name))
})
const choiceText = computed(
  () => choices.value.find((c) => c.code === model.value)?.label || t('rfqPick'),
)
function choose(value: unknown) {
  const country = buyerCountry(value)
  if (!country) return
  edited.value = true
  model.value = country
}
onMounted(async () => {
  if (edited.value || model.value) return
  try {
    const result = await $fetch('/api/inquiries/country', { retry: 0, timeout: 3000 })
    detected.value = buyerCountry(result.country)
    if (!interacting.value && !edited.value && !model.value) model.value = detected.value
  } catch {
    /* Choosing a country never depends on a location service. */
  }
})
</script>
<template>
  <div class="field">
    <label id="country-label" for="rfq-country">{{ t('rfqCountry') }} <b>*</b></label>
    <USelectMenu
      id="rfq-country"
      name="country"
      :model-value="model || undefined"
      :items="choices"
      value-key="code"
      :filter-fields="['label', 'search']"
      :aria-invalid="!!error"
      aria-labelledby="country-label country-selection"
      :aria-describedby="error ? 'err-country' : undefined"
      :search-input="searchOptions"
      :placeholder="t('rfqPick')"
      portal="#main-content"
      :content="{ collisionPadding: 12 }"
      :ui="{ item: 'min-h-11 text-base', content: 'max-h-72' }"
      class="places"
      variant="none"
      size="xl"
      @update:open="interacting = $event"
      @update:model-value="choose"
    >
      <template #empty>{{ t('countryNotFound') }}</template>
    </USelectMenu>
    <span id="country-selection" class="sr-only">{{ choiceText }}</span>
    <small v-if="error" id="err-country" class="error">{{ error }}</small>
    <small v-else-if="model && model === detected && !edited" class="muted">{{
      t('rfqAuto')
    }}</small>
  </div>
</template>
<style scoped>
.field :deep(.places) {
  width: 100%;
  display: flex;
  font-size: 16px;
  cursor: pointer;
  min-height: 46px;
  background: white;
  color: var(--ink);
  border: 1px solid #b9cbd5;
  padding: 10px 40px 10px 12px;
  border-radius: 4px;
}
.field :deep(.places [data-slot='placeholder']) {
  color: #526a7a;
}
.field :deep(.places[aria-invalid='true']) {
  border-color: var(--danger);
}
.field :deep(.places:focus-visible) {
  outline: 2px solid var(--ocean);
  outline-offset: 2px;
}
small {
  display: block;
  margin-top: 6px;
  line-height: 1.5;
}
</style>
