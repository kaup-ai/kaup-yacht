<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const missing = computed(() => props.error?.statusCode === 404)
const title = computed(() => t(missing.value ? 'pageNotFoundTitle' : 'routeError'))
useHead(() => ({
  title: title.value + ' | KAUP YACHT',
  htmlAttrs: { lang: locale.value === 'zh' ? 'zh-CN' : 'en' },
  meta: [{ name: 'robots', content: 'noindex, follow' }],
}))
const searchOpen = ref(false)
</script>

<template>
  <div class="site-shell">
    <AppHeader v-model:search-open="searchOpen" />
    <main id="main-content" :inert="searchOpen">
      <div class="container section">
        <div class="empty">
          <div class="empty-icon">{{ error?.statusCode || 500 }}</div>
          <h1>{{ title }}</h1>
          <p>{{ t(missing ? 'pageNotFoundDesc' : 'routeErrorDesc') }}</p>
          <div class="recovery">
            <a :href="localePath('/products')" class="button">{{ t('backBrowse') }} →</a>
            <a :href="localePath('/rfq')" class="button secondary">{{ t('generalRfq') }}</a>
            <a :href="localePath('/')" class="text-link">{{ t('backHome') }}</a>
          </div>
        </div>
      </div>
    </main>
    <AppFooter :inert="searchOpen" />
  </div>
</template>
<style scoped>
.recovery {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 18px;
  margin-top: 24px;
}
p {
  max-width: 60ch;
  margin-inline: auto;
}
</style>
