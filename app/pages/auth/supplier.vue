<script setup lang="ts">
const { t } = useI18n()

useYachtSeo({
  title: computed(() => t('supplierLogin') + ' | KAUP YACHT'),
  description: computed(() => t('authSupplierCopy')),
  path: '/auth/supplier',
  index: false,
})
</script>

<template>
  <AuthPanel role="supplier" />
</template>
