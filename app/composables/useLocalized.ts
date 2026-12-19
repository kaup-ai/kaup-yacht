import type { LocalizedText } from '#shared/types/catalog'

export function useLocalized() {
  const { locale } = useI18n()
  const isZh = computed(() => locale.value === 'zh')
  const tr = (value: LocalizedText | null | undefined) => {
    if (!value) return ''
    return isZh.value ? value.zh : value.en
  }
  return { locale, isZh, tr }
}
