<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { useDemoSession } from '~/composables/useDemoSession'
import { useMarketplace } from '~/composables/useMarketplace'
import { resolvePublicMedia } from '~/utils/media'

const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const { session, supplierProfile, ready } = useDemoSession()
const { drafts, error: marketplaceError, ready: marketplaceReady, load } = useMarketplace()

const route = useRoute()

useYachtSeo({
  title: computed(() => t('myProducts') + ' | KAUP YACHT'),
  description: computed(() => t('publishDesc')),
  path: '/supplier',
  index: false,
})

const ownId = computed(() => supplierProfile.value?.id || session.value?.id || '')
const ownDrafts = computed(() =>
  drafts.value.filter((entry) => !entry.supplier_id || entry.supplier_id === ownId.value),
)
const isSupplier = computed(() => session.value?.role === 'supplier')
const returnTo = computed(() => route.fullPath)
const supplierAuthLink = computed(() => ({
  path: localePath('/auth/supplier'),
  query: { return: returnTo.value },
}))

function draftTitle(entry: (typeof drafts.value)[number]) {
  const zh = entry.i18n?.zh?.title || ''
  const en = entry.i18n?.en?.title || ''
  return tr({ zh: zh || t('draft'), en: en || zh || t('draft') })
}

function draftCategory(entry: (typeof drafts.value)[number]) {
  const category = categories.find((item) => item.id === entry.category_id)
  return category ? tr(category.name) : entry.category_id
}
</script>

<template>
  <div class="container supplier-list">
    <div class="page-intro">
      <div class="eyebrow">{{ t('supplierMode') }}</div>
      <h1>{{ t('myProducts') }}</h1>
      <p>{{ t('publishDesc') }}</p>
    </div>

    <div v-if="!ready || !marketplaceReady" class="ia-aside-card">
      <p class="muted">{{ t('redirecting') }}</p>
    </div>

    <template v-else-if="!session">
      <div class="empty">
        <h2>{{ t('sellerOnlyTitle') }}</h2>
        <p>{{ t('loginDemo') }}</p>
        <NuxtLink class="button" :to="supplierAuthLink">{{ t('supplierLogin') }}</NuxtLink>
      </div>
    </template>

    <template v-else-if="!isSupplier">
      <div class="empty">
        <h2>{{ t('sellerOnlyTitle') }}</h2>
        <p>{{ t('sellerOnlyHint') }}</p>
        <NuxtLink class="button" :to="supplierAuthLink">{{ t('switchSupplier') }}</NuxtLink>
      </div>
    </template>

    <template v-else>
      <div
        v-if="marketplaceError"
        class="ia-callout warning"
        role="alert"
        style="margin-bottom: 18px"
      >
        {{ t('storageError') }}
        <button type="button" class="button secondary" style="margin-left: 12px" @click="load">
          {{ t('retry') }}
        </button>
      </div>

      <div class="section-head">
        <span class="count"
          ><b>{{ ownDrafts.length }}</b> {{ t('results') }}</span
        >
        <div class="ia-button-row">
          <NuxtLink class="button" :to="localePath('/publish')"> + {{ t('resetForm') }} </NuxtLink>
          <NuxtLink class="button secondary" :to="localePath('/company')">
            {{ t('companyProfile') }}
          </NuxtLink>
          <NuxtLink class="button secondary" :to="localePath('/inbox')">
            {{ t('inbox') }}
          </NuxtLink>
        </div>
      </div>

      <div v-if="ownDrafts.length" class="product-grid">
        <article v-for="entry in ownDrafts" :key="entry.id" class="panel">
          <img
            :src="resolvePublicMedia(entry.media?.[0], entry.category_id)"
            :alt="draftTitle(entry)"
            style="height: 150px; width: 100%; object-fit: cover; margin-bottom: 15px"
          />
          <span class="status" :class="entry.status === 'published' ? 'replied' : 'viewed'">
            {{ t(entry.status === 'published' ? 'submittedProduct' : 'draft') }}
          </span>
          <h3 style="margin-top: 12px">{{ draftTitle(entry) }}</h3>
          <p class="muted">{{ draftCategory(entry) }}</p>
          <NuxtLink
            class="button secondary full-width"
            :to="{ path: localePath('/publish'), query: { draft: entry.id } }"
          >
            {{ t('edit') }}
          </NuxtLink>
        </article>
      </div>

      <div v-else class="empty">
        <h2>{{ t('noProducts') }}</h2>
        <p>{{ t('startPublish') }}</p>
        <NuxtLink class="button" :to="localePath('/publish')">{{ t('publish') }}</NuxtLink>
      </div>
    </template>
  </div>
</template>
