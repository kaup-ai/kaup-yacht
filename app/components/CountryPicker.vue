<script setup lang="ts">
import { countryCode, countryOptions, regionFromZone } from '#shared/utils/countries'
import { tabStorage } from '~/composables/useBrowserStore'
import { readJsonResult, writeJsonResult } from '#shared/utils/storage'

const props = defineProps<{ buyerId?: string; invalid: boolean }>()
const selected = defineModel<string>({ required: true })
const { locale, t } = useI18n()
const options = computed(() => countryOptions(locale.value))
const searchInput = computed(() => ({
  placeholder: t('countryHint'),
  'aria-label': t('buyerCountry'),
}))
const key = 'ky_rfq_country_v1:' + props.buyerId
const flag = (code: string) => '/flags/' + code.toLowerCase() + '.svg'
const controller = new AbortController()

function choose(value: string) {
  const code = countryCode(value)
  if (!code) return
  selected.value = code
  const storage = props.buyerId ? tabStorage() : null
  if (storage) writeJsonResult(storage, key, code)
}

onBeforeUnmount(() => controller.abort())
onMounted(async () => {
  if (selected.value) return
  const storage = props.buyerId ? tabStorage() : null
  const saved = storage && readJsonResult(storage, key, '', countryCode)
  if (saved?.ok && saved.value) {
    selected.value = saved.value
    return
  }
  const hint = await $fetch('/api/rfq-country', {
    signal: controller.signal,
    timeout: 2000,
    retry: 0,
  }).catch(() => null)
  if (controller.signal.aborted || selected.value) return
  selected.value =
    countryCode(hint?.country) || regionFromZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
})
</script>

<template>
  <USelectMenu
    id="rfq-country"
    :model-value="selected || undefined"
    :items="options"
    value-key="code"
    :filter-fields="['code', 'label', 'english', 'chinese', 'aliases']"
    :placeholder="t('countryHint')"
    :search-input="searchInput"
    :aria-invalid="invalid || undefined"
    aria-required="true"
    size="xl"
    :class="['country-picker', { 'has-flag': selected }]"
    :ui="{ item: 'min-h-11 items-center', content: 'country-options', input: 'p-2' }"
    @update:model-value="choose"
  >
    <template v-if="selected" #leading>
      <img :src="flag(selected)" width="24" height="18" alt="" />
    </template>
    <template #item-leading="{ item }">
      <img :src="flag(item.code)" loading="lazy" width="24" height="18" alt="" />
    </template>
    <template #item-trailing="{ item }">{{ item.code }}</template>
    <template #empty>{{ t('countryEmpty') }}</template>
  </USelectMenu>
</template>

<style>
.field .country-picker {
  width: 100%;
  min-height: 46px;
  background: white;
  color: var(--ink);
  border: 1px solid #cbd8df;
  border-radius: 4px;
  box-shadow: none;
  font: inherit;
  padding: 10px 42px 10px 12px;
}
.field .country-picker.has-flag {
  padding-inline-start: 46px;
}
.country-options input {
  width: 100%;
  padding-inline-start: 40px;
}
.country-options [data-slot='itemLabel'] {
  white-space: normal;
  overflow-wrap: anywhere;
}
</style>
