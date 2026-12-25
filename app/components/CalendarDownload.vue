<script setup lang="ts">
import type { Show } from '#shared/types/catalog'
defineProps<{ show: Show }>()
const { locale, t } = useI18n()
</script>
<template>
  <a
    :href="'/api/calendar/' + show.slug + '?lang=' + locale"
    :download="show.slug + '.ics'"
    class="ics"
    :aria-label="t('eventSave') + ' · ' + show.title[locale === 'zh' ? 'zh' : 'en']"
  >
    <UIcon name="i-lucide-calendar-plus" aria-hidden="true" />{{ t('eventSave') }}
  </a>
</template>
<style scoped>
.ics {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  font-size: 14px;
  font-weight: 590;
  min-height: 44px;
  white-space: nowrap;
  color: var(--ocean);
}
.ics:hover {
  text-decoration: underline;
}
.ics .iconify {
  font-size: 18px;
}
</style>
