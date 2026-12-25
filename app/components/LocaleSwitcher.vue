<script setup lang="ts">
const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const targetLocale = computed<'en' | 'zh'>(() => (locale.value === 'zh' ? 'en' : 'zh'))
const target = computed(() => ({
  path:
    switchLocalePath(targetLocale.value).split(/[?#]/)[0] ||
    (targetLocale.value === 'zh' ? '/zh' : '/'),
  query: route.query,
  hash: route.hash,
}))
</script>

<template>
  <NuxtLink
    :to="target"
    class="language"
    :lang="targetLocale === 'zh' ? 'zh-CN' : 'en'"
    :hreflang="targetLocale === 'zh' ? 'zh-CN' : 'en'"
  >
    {{ t('language') }}
  </NuxtLink>
</template>
