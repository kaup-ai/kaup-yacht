<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

function goHome() {
  clearError({ redirect: localePath('/') })
}
</script>

<template>
  <div class="site-shell">
    <AppHeader />
    <main id="main-content">
      <div class="container section">
        <div class="empty">
          <div class="empty-icon">404</div>
          <h2>{{ t('pageNotFoundTitle') }}</h2>
          <p>{{ t('pageNotFoundDesc') }}</p>
          <button type="button" class="button" @click="goHome">{{ t('backHome') }}</button>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
