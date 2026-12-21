<script setup lang="ts">
import { countryName } from '#shared/utils/countries'
import { categories } from '#shared/data/taxonomy'
import { products } from '#shared/data/products'
import type { AttachmentMeta } from '#shared/types/catalog'
import { createInquiry, validateRfqForm } from '#shared/utils/inquiries'
import { productPrimaryImage } from '#shared/utils/catalog'
import { useDemoSession } from '~/composables/useDemoSession'
import { useMarketplace } from '~/composables/useMarketplace'

const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const route = useRoute()
const { session, ready: sessionReady } = useDemoSession()
const {
  createInquiry: persistInquiry,
  error: marketplaceError,
  ready: marketplaceReady,
} = useMarketplace()

useYachtSeo({
  title: computed(() => t('rfqTitle') + ' | KAUP YACHT'),
  description: computed(() => t('rfqDesc')),
  path: '/rfq',
  index: false,
})

const isBuyer = computed(() => session.value?.role === 'buyer')
const returnTo = computed(() => route.fullPath)
const buyerLoginLink = computed(() => ({
  path: localePath('/auth/buyer'),
  query: { return: returnTo.value },
}))
const productId = computed(() =>
  typeof route.query.product === 'string' ? route.query.product : '',
)
const product = computed(() =>
  productId.value ? products.find((entry) => entry.id === productId.value) : undefined,
)
const productMissing = computed(() => Boolean(productId.value) && !product.value)
const initialCategory = computed(() =>
  typeof route.query.category === 'string' ? route.query.category : '',
)

const form = reactive({
  category_id: '',
  subcategory_id: '',
  company: '',
  buyer_country: '',
  quantity: '',
  expected_delivery: '',
  incoterms: 'FOB' as 'EXW' | 'FOB' | 'CIF',
  message: '',
})
const attachments = ref<AttachmentMeta[]>([])
const errors = ref<Record<string, string>>({})
const feedback = ref('')
const success = ref(false)
let initialized = false

const selectedCategory = computed(() =>
  categories.find((category) => category.id === form.category_id),
)
const subcategories = computed(() => selectedCategory.value?.subcategories || [])
const matchesProduct = computed(
  () =>
    Boolean(product.value) &&
    product.value?.category_id === form.category_id &&
    product.value?.subcategory_id === form.subcategory_id,
)
const showProductContext = computed(() => Boolean(product.value) && matchesProduct.value)

function initFromContext() {
  if (initialized || !sessionReady.value || !marketplaceReady.value || !isBuyer.value) return
  const validInitialCategory = categories.some((category) => category.id === initialCategory.value)
    ? initialCategory.value
    : ''
  form.category_id = product.value?.category_id || validInitialCategory
  form.subcategory_id = product.value?.subcategory_id || ''
  form.company = session.value?.company || session.value?.name || ''
  initialized = true
}

watch(
  () => [sessionReady.value, marketplaceReady.value, isBuyer.value, product.value?.id],
  () => {
    if (
      isBuyer.value &&
      initialized &&
      product.value &&
      form.category_id !== product.value.category_id
    ) {
      form.category_id = product.value.category_id
      form.subcategory_id = product.value.subcategory_id
    }
    initFromContext()
  },
  { immediate: true },
)

watch(
  () => product.value?.id,
  (nextId, previousId) => {
    if (nextId && nextId !== previousId && isBuyer.value && product.value) {
      form.category_id = product.value.category_id
      form.subcategory_id = product.value.subcategory_id
      errors.value = {}
    }
  },
)

function onCategoryChange() {
  form.subcategory_id = ''
  errors.value = {}
}

function onAttachmentsChange(event: Event) {
  const input = event.target as HTMLInputElement
  attachments.value = Array.from(input.files || []).map((file) => ({
    name: file.name,
    size: file.size,
    type: file.type,
  }))
}

function fieldError(key: string) {
  return errors.value[key] ? t(errors.value[key] || '') : ''
}

function focusFirstInvalid() {
  if (!import.meta.client) return
  nextTick(() => {
    const target = document.querySelector<HTMLElement>('[aria-invalid="true"]')
    target?.scrollIntoView({ block: 'center' })
    target?.focus()
  })
}

function submit() {
  feedback.value = ''
  if (!isBuyer.value || !session.value?.id) return
  const nextErrors = validateRfqForm({ ...form })
  errors.value = nextErrors
  if (Object.keys(nextErrors).length) {
    focusFirstInvalid()
    return
  }
  const inquiry = createInquiry({
    userId: session.value.id,
    productId: matchesProduct.value ? product.value?.id || null : null,
    form: { ...form, buyer_country: countryName(form.buyer_country, locale.value) },
    attachments: attachments.value,
  })
  if (!persistInquiry(inquiry)) {
    feedback.value = t('storageError')
    return
  }
  success.value = true
  feedback.value = ''
  errors.value = {}
  form.category_id = product.value?.category_id || ''
  form.subcategory_id = product.value?.subcategory_id || ''
  form.company = session.value?.company || session.value?.name || ''
  form.quantity = ''
  form.expected_delivery = ''
  form.message = ''
  form.incoterms = 'FOB'
  attachments.value = []
}
</script>

<template>
  <div>
    <div class="container">
      <div class="page-intro">
        <div class="eyebrow">{{ t('rfqEyebrow') }}</div>
        <h1>{{ t('rfqTitle') }}</h1>
        <p>{{ t('rfqDesc') }}</p>
      </div>

      <div v-if="!sessionReady || !marketplaceReady" class="ia-aside-card">
        <p class="muted">{{ t('redirecting') }}</p>
      </div>

      <div v-else-if="!session || !isBuyer" class="empty">
        <h2>{{ t('authRequired') }}</h2>
        <p>{{ t('loginDemo') }}</p>
        <NuxtLink class="button" :to="buyerLoginLink">{{ t('buyerSignIn') }}</NuxtLink>
      </div>

      <div v-else-if="productMissing" class="empty">
        <h2>{{ t('notFound') }}</h2>
        <p>{{ t('adjust') }}</p>
        <NuxtLink class="button" :to="localePath('/products')">
          {{ t('backBrowse') }}
        </NuxtLink>
      </div>

      <template v-else>
        <div v-if="success" class="ia-callout" role="status" style="margin-bottom: 18px">
          <strong>{{ t('rfqSuccess') }}</strong>
          <p style="margin: 8px 0 14px">{{ t('rfqSuccessDesc') }}</p>
          <div class="ia-button-row">
            <NuxtLink class="button" :to="localePath('/my-rfq')">
              {{ t('viewMyInquiries') }}
            </NuxtLink>
            <NuxtLink class="button secondary" :to="localePath('/products')">
              {{ t('backBrowse') }}
            </NuxtLink>
            <button type="button" class="button secondary" @click="success = false">
              {{ t('close') }}
            </button>
          </div>
        </div>

        <div
          v-if="feedback || marketplaceError"
          class="ia-callout warning"
          role="alert"
          style="margin-bottom: 18px"
        >
          {{ feedback || t('storageError') }}
        </div>

        <div class="form-layout">
          <form novalidate @submit.prevent="submit">
            <div id="rfq-product-context">
              <div v-if="showProductContext && product" class="context">
                <img
                  :src="productPrimaryImage(product)"
                  :alt="tr({ zh: product.i18n.zh.title, en: product.i18n.en.title })"
                />
                <div>
                  <div class="eyebrow">{{ selectedCategory ? tr(selectedCategory.name) : '' }}</div>
                  <h3>{{ tr({ zh: product.i18n.zh.title, en: product.i18n.en.title }) }}</h3>
                  <p>{{ tr(product.supplier.name) }}</p>
                </div>
              </div>
              <div v-else-if="!product" class="context">
                <div class="context-symbol">
                  <UIcon name="i-lucide-file-text" aria-hidden="true" />
                </div>
                <div>
                  <h3>{{ t('general') }}</h3>
                  <p>{{ t('rfqDesc') }}</p>
                </div>
              </div>
            </div>

            <section class="panel">
              <h2>{{ t('generalRfq') }}</h2>
              <div class="form-grid">
                <div class="field">
                  <label for="rfq-category">{{ t('category') }} <b>*</b></label>
                  <select
                    id="rfq-category"
                    v-model="form.category_id"
                    :aria-invalid="Boolean(errors.category_id) || undefined"
                    @change="onCategoryChange"
                  >
                    <option value="">{{ t('select') }}</option>
                    <option v-for="category in categories" :key="category.id" :value="category.id">
                      {{ tr(category.name) }}
                    </option>
                  </select>
                  <small class="error">{{ fieldError('category_id') }}</small>
                </div>
                <div class="field">
                  <label for="rfq-subcategory">{{ t('subcategory') }} <b>*</b></label>
                  <select
                    id="rfq-subcategory"
                    v-model="form.subcategory_id"
                    :disabled="!form.category_id"
                    :aria-invalid="Boolean(errors.subcategory_id) || undefined"
                  >
                    <option value="">{{ t('select') }}</option>
                    <option
                      v-for="subcategory in subcategories"
                      :key="subcategory.id"
                      :value="subcategory.id"
                    >
                      {{ tr(subcategory.name) }}
                    </option>
                  </select>
                  <small class="error">{{ fieldError('subcategory_id') }}</small>
                </div>
                <div class="field">
                  <label for="rfq-company">{{ t('company') }} <b>*</b></label>
                  <input
                    id="rfq-company"
                    v-model="form.company"
                    type="text"
                    autocomplete="organization"
                    :aria-invalid="Boolean(errors.company) || undefined"
                  />
                  <small class="error">{{ fieldError('company') }}</small>
                </div>
                <div class="field">
                  <label for="rfq-country">{{ t('buyerCountry') }} <b>*</b></label>
                  <CountryPicker
                    :key="session.id"
                    v-model="form.buyer_country"
                    :buyer-id="session.id"
                    :invalid="Boolean(errors.buyer_country)"
                    @update:model-value="delete errors.buyer_country"
                  />
                  <small class="error">{{ fieldError('buyer_country') }}</small>
                </div>
                <div class="field">
                  <label for="rfq-quantity">{{ t('quantity') }} <b>*</b></label>
                  <input
                    id="rfq-quantity"
                    v-model="form.quantity"
                    type="number"
                    min="0.01"
                    step="any"
                    :aria-invalid="Boolean(errors.quantity) || undefined"
                  />
                  <small class="error">{{ fieldError('quantity') }}</small>
                </div>
                <div class="field">
                  <label for="rfq-delivery">{{ t('delivery') }}</label>
                  <input id="rfq-delivery" v-model="form.expected_delivery" type="date" />
                </div>
                <div class="field">
                  <label for="rfq-terms">{{ t('terms') }}</label>
                  <select id="rfq-terms" v-model="form.incoterms">
                    <option value="EXW">EXW</option>
                    <option value="FOB">FOB</option>
                    <option value="CIF">CIF</option>
                  </select>
                </div>
                <div class="field full">
                  <label for="rfq-message">{{ t('message') }} <b>*</b></label>
                  <textarea
                    id="rfq-message"
                    v-model="form.message"
                    :placeholder="t('messageHint')"
                    :aria-invalid="Boolean(errors.message) || undefined"
                  />
                  <small class="error">{{ fieldError('message') }}</small>
                </div>
                <div class="field full">
                  <label for="rfq-attachments">{{ t('attachments') }}</label>
                  <input id="rfq-attachments" type="file" multiple @change="onAttachmentsChange" />
                  <p class="muted" style="margin: 8px 0 0">{{ t('attachmentHint') }}</p>
                  <div v-if="attachments.length">
                    <div v-for="file in attachments" :key="file.name" class="file-item">
                      {{ file.name }}
                      <small
                        >{{ Math.max(1, Math.round(file.size / 1024)) }} KB ·
                        {{ t('filePlaceholder') }}</small
                      >
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div class="form-actions">
              <button class="button" type="submit">{{ t('submitRfq') }} →</button>
            </div>
          </form>

          <aside class="form-aside">
            <div class="form-note">
              <h3>{{ t('rfq') }}</h3>
              <p>{{ t('quoteDesc') }}</p>
            </div>
          </aside>
        </div>
      </template>
    </div>
  </div>
</template>
