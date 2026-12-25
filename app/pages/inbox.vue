<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { fleet as products } from '#shared/data/inventory'
import type { AttachmentMeta, Inquiry } from '#shared/types/catalog'
import { filterInboxRfqs, unreadInquiryCount } from '#shared/utils/inquiries'
import { productPrimaryImage } from '#shared/utils/catalog'
import { useDemoSession } from '~/composables/useDemoSession'
import { useMarketplace } from '~/composables/useMarketplace'

const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const route = useRoute()
const { session, ready: sessionReady } = useDemoSession()
const {
  rfqs,
  error: marketplaceError,
  ready: marketplaceReady,
  load,
  markInquiryViewed,
  replyToInquiry,
} = useMarketplace()

useYachtSeo({
  title: computed(() => t('inboxTitle') + ' | KAUP YACHT'),
  description: computed(() => t('inboxDesc')),
  path: '/inbox',
  index: false,
})

const isSupplier = computed(() => session.value?.role === 'supplier')
const supplierAuthLink = computed(() => ({
  path: localePath('/auth/supplier'),
  query: { return: route.fullPath },
}))

const state = reactive({
  status: '',
  from: '',
  to: '',
  sort: 'newest' as 'newest' | 'oldest',
})
const selectedId = ref('')
const replyMessage = ref('')
const replyAttachments = ref<AttachmentMeta[]>([])
const replyError = ref('')
const statusFeedback = ref('')
const storageMessage = ref('')

const filtered = computed(() => filterInboxRfqs(rfqs.value, state))
const unreadCount = computed(() => unreadInquiryCount(rfqs.value))
const selected = computed(() => rfqs.value.find((entry) => entry.id === selectedId.value))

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

function openInquiry(row: Inquiry) {
  storageMessage.value = ''
  replyError.value = ''
  statusFeedback.value = ''
  replyMessage.value = ''
  replyAttachments.value = []
  if (row.status === 'submitted') {
    if (!markInquiryViewed(row.id)) {
      storageMessage.value = t('storageError')
      return
    }
  }
  selectedId.value = row.id
}

function closeDetail() {
  selectedId.value = ''
  replyError.value = ''
  statusFeedback.value = ''
}

function onReplyAttachments(event: Event) {
  const input = event.target as HTMLInputElement
  replyAttachments.value = Array.from(input.files || []).map((file) => ({
    name: file.name,
    size: file.size,
    type: file.type,
  }))
}

function submitReply() {
  replyError.value = ''
  statusFeedback.value = ''
  storageMessage.value = ''
  if (!selected.value) return
  if (!replyMessage.value.trim()) {
    replyError.value = t('required')
    return
  }
  const result = replyToInquiry(selected.value.id, replyMessage.value, replyAttachments.value)
  if (!result.ok) {
    if (result.error === 'empty') replyError.value = t('required')
    else storageMessage.value = t('storageError')
    return
  }
  replyMessage.value = ''
  replyAttachments.value = []
  statusFeedback.value = t('replySuccess')
}

function refresh() {
  storageMessage.value = ''
  load()
}
</script>

<template>
  <div>
    <div class="container">
      <div class="page-intro">
        <div class="eyebrow">{{ t('supplierMode') }}</div>
        <h1>{{ t('inboxTitle') }}</h1>
        <p>{{ t('inboxDesc') }}</p>
      </div>

      <div v-if="!sessionReady || !marketplaceReady" class="ia-aside-card">
        <p class="muted">{{ t('redirecting') }}</p>
      </div>

      <div v-else-if="!session" class="empty">
        <h2>{{ t('sellerOnlyTitle') }}</h2>
        <p>{{ t('loginDemo') }}</p>
        <NuxtLink class="button" :to="supplierAuthLink">{{ t('supplierLogin') }}</NuxtLink>
      </div>

      <div v-else-if="!isSupplier" class="empty">
        <h2>{{ t('sellerOnlyTitle') }}</h2>
        <p>{{ t('sellerOnlyHint') }}</p>
        <NuxtLink class="button" :to="supplierAuthLink">{{ t('switchSupplier') }}</NuxtLink>
      </div>

      <template v-else>
        <div class="metrics">
          <div class="metric">
            <strong>{{ unreadCount }}</strong>
            <span>{{ t('unread') }}</span>
          </div>
          <div class="metric">
            <strong>{{ rfqs.length }}</strong>
            <span>{{ t('allInquiries') }}</span>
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

        <div class="panel" style="padding: 18px">
          <div class="inbox-toolbar">
            <div class="field">
              <label for="inbox-status">{{ t('status') }}</label>
              <select id="inbox-status" v-model="state.status">
                <option value="">{{ t('all') }}</option>
                <option value="submitted">{{ t('submitted') }}</option>
                <option value="viewed">{{ t('viewed') }}</option>
                <option value="replied">{{ t('replied') }}</option>
              </select>
            </div>
            <div class="field">
              <label for="inbox-from">{{ t('dateFrom') }}</label>
              <input id="inbox-from" v-model="state.from" type="date" />
            </div>
            <div class="field">
              <label for="inbox-to">{{ t('dateTo') }}</label>
              <input id="inbox-to" v-model="state.to" type="date" />
            </div>
            <div class="field">
              <label for="inbox-sort">{{ t('sort') }}</label>
              <select id="inbox-sort" v-model="state.sort">
                <option value="newest">{{ t('newest') }}</option>
                <option value="oldest">{{ t('oldest') }}</option>
              </select>
            </div>
          </div>
        </div>

        <div class="ia-split" style="margin-top: 22px">
          <section id="inquiry-list" aria-live="polite">
            <div v-if="filtered.length">
              <button
                v-for="row in filtered"
                :key="row.id"
                type="button"
                class="inquiry-item"
                :class="{ selected: row.id === selectedId }"
                @click="openInquiry(row)"
              >
                <img :src="inquiryImage(row)" alt="" />
                <div>
                  <h3>{{ inquiryTitle(row) }}</h3>
                  <p>{{ row.buyer.company }} · {{ row.buyer.country }}</p>
                </div>
                <div class="inquiry-meta">
                  <p>
                    {{ t('quantity') }} {{ row.quantity }}
                    <template v-if="row.target_country"> · {{ row.target_country }}</template>
                  </p>
                  <p>{{ formatDate(row.created_at) }}</p>
                </div>
                <div class="status-cell">
                  <span class="status" :class="row.status">{{ t(row.status) }}</span>
                </div>
              </button>
            </div>
            <div v-else class="empty">
              <h2>{{ t('noInquiries') }}</h2>
              <p>{{ t('noInquiriesHint') }}</p>
              <NuxtLink class="button" :to="localePath('/rfq')">{{ t('generalRfq') }}</NuxtLink>
            </div>
          </section>

          <aside v-if="selected" class="ia-aside-card">
            <div class="drawer-header" style="display: flex; align-items: center; gap: 12px">
              <h2 style="margin: 0; flex: 1">{{ t('inquiryDetails') }}</h2>
              <button type="button" class="button secondary" @click="closeDetail">
                {{ t('close') }}
              </button>
            </div>
            <span
              class="status"
              :class="selected.status"
              style="display: inline-block; margin-top: 12px"
            >
              {{ t(selected.status) }}
            </span>

            <div class="context" style="margin-top: 16px">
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
                  <th scope="row">{{ t('quantity') }}</th>
                  <td>{{ selected.quantity }}</td>
                </tr>
                <tr v-if="selected.target_country">
                  <th scope="row">{{ t('targetCountry') }}</th>
                  <td>{{ selected.target_country }}</td>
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
            <p class="inquiry-message">{{ selected.message }}</p>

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

            <div v-if="selected.reply" class="reply-block">
              <strong>{{ t('yourReply') }}</strong>
              <p class="inquiry-message">{{ selected.reply.message }}</p>
              <div v-if="selected.reply.attachments.length">
                <div v-for="file in selected.reply.attachments" :key="file.name" class="file-item">
                  {{ file.name }}
                  <small
                    >{{ Math.max(1, Math.round(file.size / 1024)) }} KB ·
                    {{ t('filePlaceholder') }}</small
                  >
                </div>
              </div>
              <small>{{ formatDate(selected.reply.created_at) }}</small>
            </div>

            <form novalidate style="margin-top: 20px" @submit.prevent="submitReply">
              <h3>{{ t('reply') }}</h3>
              <div class="field">
                <label for="reply-message">{{ t('replyMessage') }} <b>*</b></label>
                <textarea
                  id="reply-message"
                  v-model="replyMessage"
                  :placeholder="t('replyHint')"
                  :aria-invalid="Boolean(replyError) || undefined"
                />
                <small class="error">{{ replyError }}</small>
              </div>
              <div class="field">
                <label for="reply-attachments">{{ t('attachments') }}</label>
                <input id="reply-attachments" type="file" multiple @change="onReplyAttachments" />
                <p class="muted">{{ t('attachmentHint') }}</p>
                <div v-if="replyAttachments.length">
                  <div v-for="file in replyAttachments" :key="file.name" class="file-item">
                    {{ file.name }}
                    <small
                      >{{ Math.max(1, Math.round(file.size / 1024)) }} KB ·
                      {{ t('filePlaceholder') }}</small
                    >
                  </div>
                </div>
              </div>
              <p v-if="statusFeedback" class="muted" role="status">{{ statusFeedback }}</p>
              <button class="button full-width" type="submit">{{ t('sendReply') }}</button>
            </form>
          </aside>

          <aside v-else class="ia-aside-card">
            <h3>{{ t('inquiryDetails') }}</h3>
            <p>{{ t('inboxDesc') }}</p>
          </aside>
        </div>
      </template>
    </div>
  </div>
</template>
