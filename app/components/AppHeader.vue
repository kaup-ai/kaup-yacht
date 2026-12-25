<script setup lang="ts">
import { categories } from '#shared/data/buyerCategories'

const { t } = useI18n()
const { tr } = useLocalized()
const { items } = useSelection()
const localePath = useLocalePath()
const route = useRoute()
const inquiryLink = useInquiryLink()
function isActive(path: string) {
  const localized = localePath(path)
  if (path === '/') return route.path === localized || route.path === '/zh'
  return route.path === localized || route.path.startsWith(localized + '/')
}

const searchOpen = defineModel<boolean>('searchOpen', { required: true })
let phoneLayout: MediaQueryList | undefined
const searchToggle = ref<HTMLButtonElement>()
const search = ref<{ focusInput: () => void }>()
async function toggleSearch() {
  closeMenu()
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    await nextTick()
    search.value?.focusInput()
  } else searchToggle.value?.focus({ preventScroll: true })
}
function closeSearch() {
  searchOpen.value = false
}
const menu = ref<HTMLDetailsElement>()
const explore = ref<HTMLDetailsElement>()
const resources = [
  { path: '/knowledge', label: 'siteNavKnowledge' },
  { path: '/news', label: 'navNews' },
  { path: '/exhibitions', label: 'navShows' },
  { path: '/about', label: 'aboutNav' },
]
function closeMenu() {
  for (const panel of [menu.value, explore.value]) if (panel?.open) panel.open = false
}
function dismiss(event: Event) {
  if (
    searchOpen.value &&
    event.target instanceof Element &&
    !event.target.closest('.nav-search, .catalogue-search, .search-shade')
  )
    closeSearch()
  for (const panel of [menu.value, explore.value]) {
    if (panel?.open && event.target instanceof Node && !panel.contains(event.target))
      panel.open = false
  }
}
function escapeMenu(event: KeyboardEvent) {
  if (event.defaultPrevented || event.isComposing) return
  if (searchOpen.value) {
    closeSearch()
    searchToggle.value?.focus()
    return
  }
  const panel = [menu.value, explore.value].find((item) => item?.open)
  if (panel) {
    closeMenu()
    panel.querySelector('summary')?.focus()
  }
}
onMounted(() => {
  document.addEventListener('pointerdown', dismiss)
  document.addEventListener('focusin', dismiss)
  window.addEventListener('pageshow', closeMenu)
  phoneLayout = window.matchMedia('(max-width: 650px)')
  phoneLayout.addEventListener('change', closeSearch)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', dismiss)
  document.removeEventListener('focusin', dismiss)
  window.removeEventListener('pageshow', closeMenu)
  phoneLayout?.removeEventListener('change', closeSearch)
})
watch(
  () => route.fullPath,
  () => {
    closeMenu()
    closeSearch()
  },
)
</script>

<template>
  <a class="skip-link" href="#main-content">{{ t('siteSkipLink') }}</a>
  <header
    class="main-header buyer-header"
    @keydown.esc="escapeMenu"
    @click="($event.target as Element).closest('a') && closeMenu()"
  >
    <button
      v-if="searchOpen"
      tabindex="-1"
      type="button"
      class="search-shade"
      :aria-label="t('closeSearch')"
      @click="toggleSearch"
    />
    <div class="container header-row">
      <NuxtLink :to="localePath('/')" class="brand">
        <AppLogo />
      </NuxtLink>
      <CatalogSearch
        id="site-search"
        ref="search"
        :class="{ 'search-expanded': searchOpen }"
        @picked="closeSearch"
      />
      <NuxtLink :to="inquiryLink" class="button compact">
        {{ t('siteNavRfq') }} <span aria-hidden="true">↗</span>
      </NuxtLink>
      <LocaleSwitcher />
    </div>
    <nav class="main-nav" :aria-label="t('navigation')">
      <div class="container">
        <NuxtLink class="nav-home" :to="localePath('/')" :class="{ active: isActive('/') }">
          {{ t('siteNavHome') }}
        </NuxtLink>
        <details ref="menu" class="category-menu">
          <summary>{{ t('siteNavCategories') }}</summary>
          <div class="category-menu-panel" @click="closeMenu">
            <NuxtLink
              v-for="category in categories"
              :key="category.id"
              :to="localePath('/categories/' + category.slug)"
              :class="{ active: isActive('/categories/' + category.slug) }"
            >
              <strong>{{ tr(category.name) }}</strong>
              <small>{{ tr(category.description) }}</small>
            </NuxtLink>
            <NuxtLink :to="localePath('/products')" class="category-menu-all">
              {{ t('siteNavCategoriesAll') }} →
            </NuxtLink>
          </div>
        </details>
        <NuxtLink :to="localePath('/products')" :class="{ active: isActive('/products') }">
          {{ t('siteNavProducts') }}
        </NuxtLink>
        <NuxtLink
          v-for="r in resources"
          :key="r.path"
          class="nav-resource"
          :class="{ active: isActive(r.path) }"
          :to="localePath(r.path)"
        >
          {{ t(r.label) }}
        </NuxtLink>
        <details ref="explore" class="category-menu mobile-explore">
          <summary :class="{ active: resources.some((r) => isActive(r.path)) }">
            {{ t('explore') }}
          </summary>
          <div class="category-menu-panel" @click="closeMenu">
            <NuxtLink
              v-for="r in resources"
              :key="r.path"
              :class="{ active: isActive(r.path) }"
              :to="localePath(r.path)"
            >
              <strong>{{ t(r.label) }}</strong>
            </NuxtLink>
          </div>
        </details>
        <button
          ref="searchToggle"
          class="nav-search"
          type="button"
          :aria-label="t(searchOpen ? 'closeSearch' : 'siteSearchLabel')"
          :aria-expanded="searchOpen"
          aria-controls="site-search"
          @click="toggleSearch"
        >
          <UIcon :name="searchOpen ? 'i-lucide-x' : 'i-lucide-search'" aria-hidden="true" />
        </button>
        <NuxtLink
          class="nav-saved"
          :to="localePath('/shortlist')"
          :class="{ active: isActive('/shortlist') }"
        >
          <UIcon name="i-lucide-bookmark" aria-hidden="true" /><span>{{ t('shortlist') }}</span
          ><b>{{ items.length }}</b>
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>
