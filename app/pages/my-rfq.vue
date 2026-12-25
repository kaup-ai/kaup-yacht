<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { fleet as products } from '#shared/data/inventory'
import type { Inquiry } from '#shared/types/catalog'
import { repliedInquiryCount, selectBuyerRfqs } from '#shared/utils/inquiries'
import { productPrimaryImage } from '#shared/utils/catalog'
import { useDemoSession } from '~/composables/useDemoSession'
import { useMarketplace } from '~/composables/useMarketplace'

const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const route = useRoute()
const { session, ready: sessionReady } = useDemoSession()
const { rfqs, error: marketplaceError, ready: marketplaceReady, load } = useMarketplace()

useYachtSeo({
  title: computed(() => t('myInquiries') + ' | KAUP YACHT'),
  description: computed(() => t('myInquiriesDesc')),
  path: '/my-rfq',
  index: false,
})

const isBuyer = computed(() => session.value?.role === 'buyer')
const buyerLoginLink = computed(() => ({
  path: localePath('/auth/buyer'),
  query: { return: route.fullPath },
}))
const state = reactive({
  status: '',
  sort: 'newest' as 'newest' | 'oldest',
})
const selectedId = ref('')
const storageMessage = ref('')

const owned = computed<Inquiry[]>(() =>
  isBuyer.value ? selectBuyerRfqs(rfqs.value, session.value) : [],
)
const filtered = computed<Inquiry[]>(() =>
  isBuyer.value ? selectBuyerRfqs(rfqs.value, session.value, state) : [],
)
const repliedCount = computed(() => repliedInquiryCount(owned.value))
const selected = computed(() => owned.value.find((row) => row.id === selectedId.value))

function productFor(row: Inquiry) {
  return row.product_id ? products.find((product) => product.id === row.product_id) : undefined
}

function inquiryTitle(row: Inquiry) {
  const product = productFor(row)
  return product ? tr({ zh: product.i18n.zh.title, en: product.i18n.en.title }) : t('general')
}

function inquiryImage(row: Inquiry) {
  const product = productFor(row)
  return product ? productPrimaryImage(product) : '/images/categories/services.webp'
}

function categoryName(row: Inquiry) {
  const category = categories.find((entry) => entry.id === row.category_id)
  return category ? tr(category.name) : '—'
}

function subcategoryName(row: Inquiry) {
  const category = categories.find((entry) => entry.id === row.category_id)
  const subcategory = category?.subcategories.find((entry) => entry.id === row.subcategory_id)
  return subcategory ? tr(subcategory.name) : '—'
}

function buyerStatusLabel(status: Inquiry['status']) {
  if (status === 'submitted') return t('buyerSubmitted')
  if (status === 'viewed') return t('buyerViewed')
  return t('buyerReplied')
}

function formatDate(value?: string) {
  if (!value) return '—'
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) return '—'
  return date.toLocaleString(locale.value === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function resetFilters() {
  state.status = ''
  state.sort = 'newest'
}

function refresh() {
  storageMessage.value = ''
  load()
}
</script>

<template>
  <div>
    <div class="container buyer-inquiries">
      <div class="page-intro">
        <div class="eyebrow">{{ t('buyerMode') }}</div>
        <h1>{{ t('myInquiries') }}</h1>
        <p>{{ t('myInquiriesDesc') }}</p>
      </div>

      <div v-if="!sessionReady || !marketplaceReady" class="ia-aside-card">
        <p class="muted">{{ t('redirecting') }}</p>
      </div>

      <div v-else-if="!session || !isBuyer" class="empty">
        <h2>{{ t('buyerTrackingTitle') }}</h2>
        <p>{{ t('buyerTrackingAuthHint') }}</p>
        <NuxtLink class="button" :to="buyerLoginLink">{{ t('buyerSignIn') }}</NuxtLink>
      </div>

      <template v-else>
        <div class="metrics">
          <div class="metric">
            <strong>{{ owned.length }}</strong>
            <span>{{ t('allInquiries') }}</span>
          </div>
          <div class="metric">
            <strong>{{ repliedCount }}</strong>
            <span>{{ t('buyerReplied') }}</span>
          </div>
        </div>

        <div
          v-if="marketplaceError || storageMessage"
          class="ia-callout warning"
          role="alert"
          style="margin-bottom: 18px"
        >
          {{ t('inquiryStorageHint') }}
          <button type="button" class="button secondary" style="margin-left: 12px" @click="refresh">
            {{ t('retry') }}
          </button>
        </div>

        <div class="panel buyer-inquiry-toolbar">
          <div class="field">
            <label for="buyer-status-filter">{{ t('status') }}</label>
            <select id="buyer-status-filter" v-model="state.status">
              <option value="">{{ t('all') }}</option>
              <option value="submitted">{{ t('buyerSubmitted') }}</option>
              <option value="viewed">{{ t('buyerViewed') }}</option>
              <option value="replied">{{ t('buyerReplied') }}</option>
            </select>
          </div>
          <div class="field">
            <label for="buyer-time-sort">{{ t('sort') }}</label>
            <select id="buyer-time-sort" v-model="state.sort">
              <option value="newest">{{ t('newest') }}</option>
              <option value="oldest">{{ t('oldest') }}</option>
            </select>
          </div>
          <NuxtLink class="button" :to="localePath('/rfq')">
            {{ t('publishPurchase') }} →
          </NuxtLink>
        </div>

        <div class="ia-split" style="margin-top: 22px">
          <section id="buyer-inquiry-list" aria-live="polite">
            <div v-if="filtered.length">
              <button
                v-for="row in filtered"
                :key="row.id"
                type="button"
                class="inquiry-item"
                :class="{ selected: row.id === selectedId }"
                @click="selectedId = row.id"
              >
                <img :src="inquiryImage(row)" alt="" />
                <div>
                  <h3>{{ inquiryTitle(row) }}</h3>
                  <p>{{ categoryName(row) }}</p>
                </div>
                <div class="inquiry-meta">
                  <p>
                    {{ t('quantity') }} {{ row.quantity }} · {{ t('targetCountry') }}
                    {{ row.target_country || '—' }}
                  </p>
                  <p>{{ formatDate(row.created_at) }}</p>
                </div>
                <div class="status-cell">
                  <span class="status" :class="row.status">
                    {{ buyerStatusLabel(row.status) }}
                  </span>
                </div>
              </button>
            </div>

            <div v-else-if="owned.length" class="empty">
              <h2>{{ t('noFilteredInquiries') }}</h2>
              <p>{{ t('changeInquiryFilter') }}</p>
              <button type="button" class="button" @click="resetFilters">
                {{ t('reset') }}
              </button>
            </div>

            <div v-else class="empty">
              <h2>{{ t('noBuyerInquiries') }}</h2>
              <p>{{ t('startBuyerInquiry') }}</p>
              <NuxtLink class="button" :to="localePath('/products')">
                {{ t('browseProducts') }}
              </NuxtLink>
            </div>
          </section>

          <aside v-if="selected" class="ia-aside-card">
            <div class="drawer-header" style="display: flex; align-items: center; gap: 12px">
              <h2 style="margin: 0; flex: 1">{{ t('yourInquiry') }}</h2>
              <button type="button" class="button secondary" @click="selectedId = ''">
                {{ t('close') }}
              </button>
            </div>
            <span
              class="status"
              :class="selected.status"
              style="display: inline-block; margin-top: 12px"
            >
              {{ buyerStatusLabel(selected.status) }}
            </span>

            <div class="buyer-inquiry-context">
              <div class="context">
                <img
                  :src="inquiryImage(selected)"
                  :alt="inquiryTitle(selected)"
                  style="width: 96px; height: 76px; object-fit: cover"
                />
                <div>
                  <div class="eyebrow">{{ categoryName(selected) }}</div>
                  <h3>{{ inquiryTitle(selected) }}</h3>
                  <p>{{ selected.buyer.company }}</p>
                </div>
              </div>
            </div>

            <table class="param-table">
              <tbody>
                <tr>
                  <th scope="row">{{ t('company') }}</th>
                  <td>{{ selected.buyer.company }}</td>
                </tr>
                <tr>
                  <th scope="row">{{ t('buyerCountry') }}</th>
                  <td>{{ selected.buyer.country }}</td>
                </tr>
                <tr>
                  <th scope="row">{{ t('category') }}</th>
                  <td>{{ categoryName(selected) }}</td>
                </tr>
                <tr>
                  <th scope="row">{{ t('subcategory') }}</th>
                  <td>{{ subcategoryName(selected) }}</td>
                </tr>
                <tr>
                  <th scope="row">{{ t('quantity') }}</th>
                  <td>{{ selected.quantity }}</td>
                </tr>
                <tr>
                  <th scope="row">{{ t('targetCountry') }}</th>
                  <td>{{ selected.target_country || '—' }}</td>
                </tr>
                <tr>
                  <th scope="row">{{ t('delivery') }}</th>
                  <td>{{ selected.expected_delivery || '—' }}</td>
                </tr>
                <tr>
                  <th scope="row">{{ t('terms') }}</th>
                  <td>{{ selected.incoterms || '—' }}</td>
                </tr>
                <tr>
                  <th scope="row">{{ t('sentAt') }}</th>
                  <td>{{ formatDate(selected.created_at) }}</td>
                </tr>
              </tbody>
            </table>

            <h3>{{ t('message') }}</h3>
            <p class="inquiry-message">{{ selected.message || '—' }}</p>

            <h3>{{ t('attachments') }}</h3>
            <div v-if="selected.attachments.length">
              <div v-for="file in selected.attachments" :key="file.name" class="file-item">
                {{ file.name }}
                <small
                  >{{ Math.max(1, Math.round(file.size / 1024)) }} KB ·
                  {{ t('filePlaceholder') }}</small
                >
              </div>
            </div>
            <p v-else class="muted">{{ t('noData') }}</p>

            <section class="buyer-reply">
              <h3>{{ t('supplierReply') }}</h3>
              <div v-if="selected.reply" class="reply-block">
                <p class="inquiry-message">{{ selected.reply.message || '—' }}</p>
                <div v-if="selected.reply.attachments.length">
                  <div
                    v-for="file in selected.reply.attachments"
                    :key="file.name"
                    class="file-item"
                  >
                    {{ file.name }}
                    <small
                      >{{ Math.max(1, Math.round(file.size / 1024)) }} KB ·
                      {{ t('filePlaceholder') }}</small
                    >
                  </div>
                </div>
                <p v-else class="muted">{{ t('noData') }}</p>
                <small>{{ t('replyTime') }} · {{ formatDate(selected.reply.created_at) }}</small>
              </div>
              <p v-else class="waiting-reply">{{ t('waitingReply') }}</p>
            </section>
          </aside>

          <aside v-else class="ia-aside-card">
            <h3>{{ t('yourInquiry') }}</h3>
            <p>{{ t('myInquiriesDesc') }}</p>
          </aside>
        </div>
      </template>
    </div>
  </div>
</template>
