<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const links = [
  { path: '/knowledge', label: 'navShortGuides' },
  { path: '/news', label: 'navShortNews' },
  { path: '/exhibitions', label: 'navShortShows' },
]
</script>
<template>
  <nav class="journal-tabs no-print" :aria-label="t('journalNav')">
    <NuxtLink v-for="link in links" :key="link.path" :to="localePath(link.path)">{{
      t(link.label)
    }}</NuxtLink>
  </nav>
</template>
<style scoped>
.journal-tabs {
  display: flex;
  align-items: center;
  gap: 24px;
  border-bottom: 1px solid var(--line);
  margin: 12px 0 clamp(25px, 3vw, 40px);
}
.journal-tabs a {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  border-bottom: 3px solid transparent;
  color: #425d72;
  font-size: 15px;
  font-weight: 570;
}
.journal-tabs a[aria-current],
.journal-tabs a:hover {
  border-bottom-color: var(--ocean);
  color: var(--ocean);
}
@media (min-width: 901px) {
  .journal-tabs {
    display: none;
  }
}
</style>
