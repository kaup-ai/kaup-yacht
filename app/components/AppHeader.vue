<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'

const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const route = useRoute()
const { session, logout } = useDemoSession()

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const primaryRoute = computed(() => (session.value?.role === 'buyer' ? '/rfq' : '/publish'))
const primaryLabel = computed(() =>
  session.value?.role === 'buyer' ? t('publishPurchase') : t('publish'),
)

const categoryMenu = useTemplateRef<HTMLDetailsElement>('categoryMenu')

function closeCategoryMenu() {
  if (categoryMenu.value) categoryMenu.value.open = false
}

function dismissOutside(event: Event) {
  const menu = categoryMenu.value
  if (menu?.open && !event.composedPath().includes(menu)) closeCategoryMenu()
}

function escapeCategoryMenu() {
  if (!categoryMenu.value?.open) return
  closeCategoryMenu()
  categoryMenu.value.querySelector('summary')?.focus()
}

onMounted(() => {
  document.addEventListener('pointerdown', dismissOutside)
  document.addEventListener('focusin', dismissOutside)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', dismissOutside)
  document.removeEventListener('focusin', dismissOutside)
})

watch(() => route.fullPath, closeCategoryMenu)

function submitSearch() {
  const q = query.value.trim()
  return navigateTo({ path: localePath('/products'), query: q ? { q } : {} })
}

function isActive(path: string) {
  const localized = localePath(path)
  if (path === '/') return route.path === localized || route.path === '/zh'
  return route.path === localized || route.path.startsWith(localized + '/')
}

function signOut() {
  logout()
  navigateTo(localePath('/'))
}

watch(
  () => route.query.q,
  (value) => {
    if (typeof value === 'string') query.value = value
  },
)
</script>

<template>
  <a class="skip-link" href="#main-content">{{ t('siteSkipLink') }}</a>
  <div class="utility">
    <div class="container">
      <span>{{ t('global') }}</span>
      <LocaleSwitcher />
    </div>
  </div>
  <header class="main-header">
    <div class="container header-row">
      <NuxtLink :to="localePath('/')" class="brand" :aria-label="t('brand')">
        <AppLogo />
      </NuxtLink>
      <form class="header-search" role="search" @submit.prevent="submitSearch">
        <label class="sr-only" for="global-search">{{ t('siteSearchLabel') }}</label>
        <input
          id="global-search"
          v-model="query"
          name="q"
          type="search"
          :placeholder="t('siteSearchPlaceholder')"
        />
        <button type="submit">{{ t('searchButton') }}</button>
      </form>
      <NuxtLink :to="localePath(primaryRoute)" class="button compact">
        {{ primaryLabel }} <span aria-hidden="true">↗</span>
      </NuxtLink>
    </div>
    <nav class="main-nav" aria-label="Primary navigation">
      <div class="container">
        <NuxtLink :to="localePath('/')" :class="{ active: isActive('/') }">
          {{ t('siteNavHome') }}
        </NuxtLink>
        <details ref="categoryMenu" class="category-menu" @keydown.esc="escapeCategoryMenu">
          <summary>{{ t('siteNavCategories') }}</summary>
          <div class="category-menu-panel">
            <NuxtLink
              v-for="category in categories"
              :key="category.id"
              :to="localePath('/categories/' + category.slug)"
              :class="{ active: isActive('/categories/' + category.slug) }"
              @click="closeCategoryMenu"
            >
              <strong>{{ tr(category.name) }}</strong>
              <small>{{ tr(category.description) }}</small>
            </NuxtLink>
            <NuxtLink
              :to="localePath('/products')"
              class="category-menu-all"
              @click="closeCategoryMenu"
            >
              {{ t('siteNavCategoriesAll') }} →
            </NuxtLink>
          </div>
        </details>
        <NuxtLink :to="localePath('/products')" :class="{ active: isActive('/products') }">
          {{ t('siteNavProducts') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/suppliers')" :class="{ active: isActive('/suppliers') }">
          {{ t('siteNavSuppliers') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/knowledge')" :class="{ active: isActive('/knowledge') }">
          {{ t('siteNavKnowledge') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/news')" :class="{ active: isActive('/news') }">
          {{ t('siteNavNews') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/exhibitions')" :class="{ active: isActive('/exhibitions') }">
          {{ t('siteNavExhibitions') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/rfq')" :class="{ active: isActive('/rfq') }">
          {{ t('siteNavRfq') }}
        </NuxtLink>
        <span class="nav-spacer" />
        <div class="account-nav">
          <template v-if="session">
            <NuxtLink v-if="session.role === 'buyer'" :to="localePath('/my-rfq')">
              {{ t('siteNavMyRfq') }}
            </NuxtLink>
            <NuxtLink v-if="session.role === 'supplier'" :to="localePath('/supplier')">
              {{ t('siteNavSupplierProducts') }}
            </NuxtLink>
            <details class="account-menu">
              <summary :aria-label="t('accountMenu')">
                {{
                  session.role === 'supplier'
                    ? session.company || session.name
                    : session.name || session.company
                }}
                <small>{{
                  t(session.role === 'supplier' ? 'identitySupplier' : 'identityBuyer')
                }}</small>
              </summary>
              <div>
                <template v-if="session.role === 'supplier'">
                  <NuxtLink :to="localePath('/company')">{{ t('siteNavCompany') }}</NuxtLink>
                  <NuxtLink :to="localePath('/supplier')">{{
                    t('siteNavSupplierProducts')
                  }}</NuxtLink>
                  <NuxtLink :to="localePath('/publish')">{{ t('siteNavPublish') }}</NuxtLink>
                  <NuxtLink :to="localePath('/inbox')">{{ t('siteNavInbox') }}</NuxtLink>
                </template>
                <template v-else>
                  <NuxtLink :to="localePath('/my-rfq')">{{ t('siteNavMyRfq') }}</NuxtLink>
                  <NuxtLink :to="localePath('/rfq')">{{ t('siteNavRfq') }}</NuxtLink>
                </template>
                <button type="button" class="link-button" @click="signOut">
                  {{ t('siteNavLogout') }}
                </button>
              </div>
            </details>
          </template>
          <template v-else>
            <NuxtLink :to="localePath('/auth/buyer')">{{ t('siteNavSignIn') }}</NuxtLink>
            <NuxtLink :to="localePath('/auth/supplier')">{{ t('siteNavSupplierAccess') }}</NuxtLink>
          </template>
        </div>
      </div>
    </nav>
  </header>
</template>
