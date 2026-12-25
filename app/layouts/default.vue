<script setup lang="ts">
const { restore } = useSelection()
onMounted(restore)
const searchOpen = ref(false)
</script>

<template>
  <div class="site-shell">
    <AppHeader v-model:search-open="searchOpen" />
    <main id="main-content" :inert="searchOpen">
      <slot />
    </main>
    <AppFooter :inert="searchOpen" />
  </div>
</template>
