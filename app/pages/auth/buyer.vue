<script setup lang="ts">
const { t } = useI18n()

useYachtSeo({
  title: computed(() => t('buyerLogin') + ' | KAUP YACHT'),
  description: computed(() => t('authBuyerCopy')),
  path: '/auth/buyer',
  index: false,
})
</script>

<template>
  <AuthPanel role="buyer" />
</template>
