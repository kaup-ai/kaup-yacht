<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M6 27 19 6v19l14 2-5 8H12Z" fill="currentColor" />
    <path d="m22 8 11 15H22Z" fill="#c95019" />
  </svg>
  <div>
    {{ t('brand') }}
    <small>{{ t('brandCn') }} · {{ t('navHint') }}</small>
  </div>
</template>
