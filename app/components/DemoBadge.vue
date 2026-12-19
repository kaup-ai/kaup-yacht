<script setup lang="ts">
const { t } = useI18n()
withDefaults(
  defineProps<{
    label?: string
    tone?: 'demo' | 'brochure'
  }>(),
  { tone: 'demo', label: '' },
)
</script>

<template>
  <span class="badge" :class="tone === 'brochure' ? 'badge-brochure' : 'badge-demo'">
    {{ label || t('demoTag') }}
  </span>
</template>
