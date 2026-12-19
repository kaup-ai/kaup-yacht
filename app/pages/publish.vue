<script setup lang="ts">
import type {
  AccountProfile,
  CategoryField,
  CategoryId,
  Certification,
  ComplianceInfo,
  ProductDraft,
  ProductParameters,
  ProductSpec,
  TradeInfo,
} from '#shared/types/catalog'
import { categories } from '#shared/data/taxonomy'
import {
  resolveProfile,
  supplierSnapshotFromProfile,
  validateProfile,
} from '#shared/utils/accounts'
import { certificateRecord, validateProduct } from '#shared/utils/catalog'
import { useDemoSession } from '~/composables/useDemoSession'
import { useMarketplace } from '~/composables/useMarketplace'
import { resolvePublicMedia } from '~/utils/media'
import { CERTIFICATION_TYPES, COUNTRY_VALUES, countryKey } from '~/utils/accountOptions'

const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const route = useRoute()
const sessionComposable = useDemoSession()
const marketplace = useMarketplace()
const { session, supplierProfile, ready: sessionReady } = sessionComposable
const { error: marketplaceError, ready: marketplaceReady, saveDraft } = marketplace

useYachtSeo({
  title: computed(() => t('publishTitle') + ' | KAUP YACHT'),
  description: computed(() => t('publishDesc')),
  path: '/publish',
  index: false,
})

const isSupplier = computed(() => session.value?.role === 'supplier')
const activeProfile = computed<AccountProfile>(() => supplierProfile.value || {})
const draftIdFromQuery = computed(() =>
  typeof route.query.draft === 'string' ? route.query.draft : '',
)
const existing = computed(() =>
  marketplace.drafts.value.find((entry) => entry.id === draftIdFromQuery.value),
)
const draftOwner = computed(
  () => existing.value?.supplier_id || existing.value?.supplier?.profile?.id || '',
)
const wrongSupplier = computed(
  () => isSupplier.value && Boolean(draftOwner.value) && draftOwner.value !== session.value?.id,
)
const supplierAuthLink = computed(() => ({
  path: localePath('/auth/supplier'),
  query: { return: route.fullPath },
}))

const categoryId = ref<CategoryId>('boats')
const subcategoryId = ref('')
const titleZh = ref('')
const titleEn = ref('')
const descriptionZh = ref('')
const descriptionEn = ref('')
const fieldValues = reactive<Record<string, string | number | null>>({})
const specs = ref<Array<{ key: string; value: string }>>([])
const media = ref<string[]>([])
const certs = ref<Certification[]>([])
const trade = reactive({
  moq: '',
  lead_time: '',
  price_min: '',
  price_max: '',
  incoterms: 'FOB' as 'EXW' | 'FOB' | 'CIF',
  unit: 'set' as 'set' | 'kg' | 'service',
})
const supplierForm = reactive({
  company: '',
  company_en: '',
  country: '',
  contact: '',
  email: '',
  city: '',
  phone: '',
  website: '',
  introZh: '',
  introEn: '',
})
const draftId = ref('')
const initializedKey = ref('')
const errors = ref<Record<string, string>>({})
const formMessage = ref('')
const formStatus = ref<'info' | 'error'>('info')
const saving = ref(false)

const currentCategory = computed(
  () => categories.find((entry) => entry.id === categoryId.value) || categories[0]!,
)
const countryOptions = computed(() =>
  Array.from(new Set([...COUNTRY_VALUES, supplierForm.country].filter(Boolean))),
)
const errorSummary = computed(() => (Object.keys(errors.value).length ? t('validation') : ''))

function fieldError(key: string) {
  return errors.value[key] ? t(errors.value[key] || '') : ''
}

function clearFieldValues() {
  for (const key of Object.keys(fieldValues)) Reflect.deleteProperty(fieldValues, key)
}

function populateSupplierForm(profile: AccountProfile) {
  Object.assign(supplierForm, {
    company: profile.company || '',
    company_en: profile.company_en || '',
    country: profile.country || '',
    contact: profile.contact || '',
    email: profile.email || '',
    city: profile.city || '',
    phone: profile.phone || '',
    website: profile.website || '',
    introZh: profile.intro?.zh || '',
    introEn: profile.intro?.en || '',
  })
}

function initializeFields(data: Record<string, unknown> | undefined) {
  clearFieldValues()
  for (const field of currentCategory.value.fields) {
    const raw = data?.[field.key]
    if (field.key === 'content' && raw && typeof raw === 'object') {
      const localized = raw as { zh?: string; en?: string }
      fieldValues[field.key] = localized.zh || localized.en || ''
    } else if (typeof raw === 'number') {
      fieldValues[field.key] = raw
    } else if (raw === null || raw === undefined) {
      fieldValues[field.key] = ''
    } else if (typeof raw === 'object') {
      const localized = raw as { zh?: string; en?: string }
      fieldValues[field.key] = localized.zh || localized.en || ''
    } else {
      fieldValues[field.key] = String(raw)
    }
  }
}

function populateFromExisting(draft: ProductDraft | undefined) {
  const profile = resolveProfile(activeProfile.value, draft?.supplier?.profile)
  populateSupplierForm(profile)
  if (!draft) {
    categoryId.value = 'boats'
    subcategoryId.value = currentCategory.value.subcategories[0]?.id || ''
    titleZh.value = ''
    titleEn.value = ''
    descriptionZh.value = ''
    descriptionEn.value = ''
    media.value = []
    certs.value = []
    specs.value = []
    Object.assign(trade, {
      moq: '',
      lead_time: '',
      price_min: '',
      price_max: '',
      incoterms: 'FOB',
      unit: 'set',
    })
    draftId.value = ''
    initializeFields(undefined)
    return
  }

  categoryId.value = draft.category_id
  subcategoryId.value = draft.subcategory_id
  titleZh.value = draft.i18n?.zh?.title || ''
  titleEn.value = draft.i18n?.en?.title || ''
  descriptionZh.value = draft.i18n?.zh?.description || ''
  descriptionEn.value = draft.i18n?.en?.description || ''
  media.value = (draft.media || []).map((src) => resolvePublicMedia(src, draft.category_id))
  certs.value = (draft.certifications || []).map((cert) => ({ ...cert }))
  specs.value = (draft.parameters?.specs || []).map((spec: ProductSpec) => ({
    key: typeof spec.key === 'string' ? spec.key : spec.key?.zh || spec.key?.en || '',
    value:
      typeof spec.value === 'string'
        ? spec.value
        : spec.value
          ? spec.value.zh || spec.value.en || ''
          : '',
  }))
  Object.assign(trade, {
    moq: draft.trade?.moq ? String(draft.trade.moq) : '',
    lead_time: draft.trade?.lead_time ? String(draft.trade.lead_time) : '',
    price_min: draft.trade?.price_min ? String(draft.trade.price_min) : '',
    price_max: draft.trade?.price_max ? String(draft.trade.price_max) : '',
    incoterms: (draft.trade?.incoterms?.[0] as 'EXW' | 'FOB' | 'CIF') || 'FOB',
    unit: (draft.trade?.unit as 'set' | 'kg' | 'service') || 'set',
  })
  draftId.value = draft.id
  initializeFields(draft.category_id === 'coatings' ? draft.compliance : draft.parameters)
}

watch(
  () =>
    [
      sessionReady.value,
      marketplaceReady.value,
      existing.value?.id || '',
      draftIdFromQuery.value,
      session.value?.id || '',
    ] as const,
  () => {
    if (
      !sessionReady.value ||
      !marketplaceReady.value ||
      !isSupplier.value ||
      wrongSupplier.value
    ) {
      return
    }
    const key = existing.value?.id || 'new:' + draftIdFromQuery.value
    if (initializedKey.value === key) return
    populateFromExisting(existing.value)
    initializedKey.value = key
    errors.value = {}
    formMessage.value = ''
  },
  { immediate: true },
)

function onCategoryChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value as CategoryId
  categoryId.value = value
  subcategoryId.value = currentCategory.value.subcategories[0]?.id || ''
  specs.value = []
  initializeFields(undefined)
  errors.value = {}
}

function addSpec() {
  specs.value = [...specs.value, { key: '', value: '' }]
}

function removeSpec(index: number) {
  specs.value = specs.value.filter((_, position) => position !== index)
}

function addCert() {
  certs.value = [...certs.value, { type: 'CCS', number: '', image: '' }]
}

function removeCert(index: number) {
  certs.value = certs.value.filter((_, position) => position !== index)
}

function onCertFile(index: number, event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const next = [...certs.value]
  const current = next[index]
  if (!current) return
  next[index] = { ...current, image: file.name }
  certs.value = next
}

async function onImagesChange(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files || [])
  if (
    files.length > 4 ||
    files.some((file) => !file.type.startsWith('image/') || file.size > 1024 * 1024)
  ) {
    formStatus.value = 'error'
    formMessage.value = t('imageError')
    input.value = ''
    return
  }
  try {
    const urls = await Promise.all(
      files.map(
        (file) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => resolve(String(reader.result || ''))
            reader.onerror = () => reject(reader.error)
            reader.readAsDataURL(file)
          }),
      ),
    )
    media.value = urls
    formStatus.value = 'info'
    formMessage.value = ''
  } catch {
    formMessage.value = t('imageError')
  }
}

function removeImage(index: number) {
  media.value = media.value.filter((_, position) => position !== index)
}

function collectCategoryValues() {
  const values: Record<string, string | number | null> = {}
  for (const field of currentCategory.value.fields) {
    const raw = fieldValues[field.key]
    const text = raw === null || raw === undefined ? '' : String(raw).trim()
    if (field.key === 'content') {
      values[field.key] = text
    } else if (field.type === 'number') {
      values[field.key] = text === '' ? null : Number(text)
    } else {
      values[field.key] = text
    }
  }
  return values
}

function buildSupplierProfile(supplierId: string): AccountProfile {
  return {
    ...activeProfile.value,
    id: supplierId,
    role: 'supplier',
    company: supplierForm.company.trim(),
    company_en: supplierForm.company_en.trim(),
    country: supplierForm.country,
    contact: supplierForm.contact.trim(),
    email: supplierForm.email.trim().toLowerCase(),
    city: supplierForm.city.trim(),
    phone: supplierForm.phone.trim(),
    website: supplierForm.website.trim(),
    intro: {
      zh: supplierForm.introZh.trim(),
      en: supplierForm.introEn.trim(),
    },
    business_type: activeProfile.value.business_type || 'manufacturer',
    main_categories: activeProfile.value.main_categories?.length
      ? activeProfile.value.main_categories
      : [categoryId.value],
    verification_status: activeProfile.value.verification_status || 'pending',
    certifications: activeProfile.value.certifications || [],
    photos: activeProfile.value.photos || [],
  }
}

function buildDraft(status: 'draft' | 'published'): {
  draft: ProductDraft
  profile: AccountProfile
} {
  const values = collectCategoryValues()
  const parameters: ProductParameters =
    categoryId.value === 'coatings'
      ? {}
      : {
          ...(values as unknown as ProductParameters),
          ...(categoryId.value === 'equipment'
            ? {
                specs: specs.value
                  .map((spec) => ({ key: spec.key.trim(), value: spec.value.trim() }))
                  .filter((spec) => spec.key || spec.value) as ProductSpec[],
              }
            : {}),
        }
  if (categoryId.value === 'services' && typeof values.content === 'string') {
    parameters.content = { zh: values.content, en: values.content }
  }
  const compliance: ComplianceInfo =
    categoryId.value === 'coatings' ? (values as ComplianceInfo) : {}
  const supplierId = activeProfile.value.id || session.value?.id || 'supplier-' + Date.now()
  const profile = buildSupplierProfile(supplierId)
  const id = draftId.value || 'draft-' + Date.now()
  const tradeInfo: TradeInfo = {
    moq: Number(trade.moq) || 0,
    lead_time: Number(trade.lead_time) || 0,
    price_min: Number(trade.price_min) || 0,
    price_max: Number(trade.price_max) || 0,
    unit: trade.unit,
    incoterms: [trade.incoterms],
    currency: 'USD',
  }
  const draft: ProductDraft = {
    id,
    category_id: categoryId.value,
    subcategory_id: subcategoryId.value,
    i18n: {
      zh: { title: titleZh.value.trim(), description: descriptionZh.value.trim() },
      en: { title: titleEn.value.trim(), description: descriptionEn.value.trim() },
    },
    media: media.value.length ? media.value : ['/images/categories/' + categoryId.value + '.webp'],
    parameters,
    compliance,
    certifications: certs.value.map((cert) =>
      certificateRecord(cert.type, cert.number.trim(), cert.image || ''),
    ),
    supplier_id: supplierId,
    supplier: {
      ...supplierSnapshotFromProfile(profile),
      profile,
      products_count: 1,
    },
    trade: tradeInfo,
    updated_at: new Date().toISOString(),
    status,
    profile_revision: profile.profile_revision,
  }
  return { draft, profile }
}

function validateCategoryField(field: CategoryField): string | null {
  const raw = fieldValues[field.key]
  const text = raw === null || raw === undefined ? '' : String(raw).trim()
  if (field.required && !text) return 'required'
  if (field.type === 'number' && text !== '') {
    const value = Number(text)
    if (!Number.isFinite(value) || value <= 0) return 'validNumber'
  }
  if (field.type === 'url' && text && !text.startsWith('/')) {
    try {
      const url = new URL(text)
      if (!['http:', 'https:'].includes(url.protocol)) return 'validWebsite'
    } catch {
      return 'validWebsite'
    }
  }
  return null
}

function validateTradeField(value: string | number): string | null {
  const text = String(value ?? '').trim()
  if (!text) return 'required'
  const numeric = Number(text)
  if (!Number.isFinite(numeric) || numeric <= 0) return 'validNumber'
  return null
}

function validateBeforeSubmit(draft: ProductDraft, profile: AccountProfile) {
  const next: Record<string, string> = {}
  for (const key of ['title_zh', 'title_en', 'description_zh', 'description_en'] as const) {
    const value =
      key === 'title_zh'
        ? titleZh.value
        : key === 'title_en'
          ? titleEn.value
          : key === 'description_zh'
            ? descriptionZh.value
            : descriptionEn.value
    if (!value.trim()) next[key] = 'required'
  }
  if (!subcategoryId.value) next.subcategory_id = 'required'
  for (const field of currentCategory.value.fields) {
    const error = validateCategoryField(field)
    if (error) next[field.key] = error
  }
  for (const [key, value] of Object.entries(validateProfile(profile))) {
    next['supplier_' + key] = value
  }
  const moqError = validateTradeField(trade.moq)
  if (moqError) next.moq = moqError
  const leadError = validateTradeField(trade.lead_time)
  if (leadError) next.lead_time = leadError
  const minError = validateTradeField(trade.price_min)
  if (minError) next.price_min = minError
  const maxError = validateTradeField(trade.price_max)
  if (maxError) next.price_max = maxError
  if (!next.price_max && !next.price_min && Number(trade.price_max) < Number(trade.price_min)) {
    next.price_max = 'validRange'
  }
  certs.value.forEach((cert, index) => {
    if (!cert.number.trim()) next['cert_number_' + index] = 'required'
  })
  for (const error of validateProduct(draft)) {
    if (!next[error]) next[error] = 'required'
  }
  return next
}

function focusFirstInvalid() {
  if (!import.meta.client) return
  nextTick(() => {
    const target = document.querySelector<HTMLElement>('[aria-invalid="true"]')
    target?.scrollIntoView({ block: 'center' })
    target?.focus()
  })
}

function saveAsDraft() {
  if (saving.value) return
  formStatus.value = 'info'
  formMessage.value = ''
  errors.value = {}
  saving.value = true
  const { draft } = buildDraft('draft')
  const result = saveDraft(draft)
  saving.value = false
  if (!result.ok) {
    formStatus.value = 'error'
    formMessage.value = t('storageError')
    return
  }
  if (!draftId.value) {
    draftId.value = draft.id
    initializedKey.value = draft.id
    navigateTo({ path: localePath('/publish'), query: { draft: draft.id } }, { replace: true })
  }
  formMessage.value = t('draftSavedInline')
}

async function submitProduct() {
  if (saving.value) return
  formMessage.value = ''
  const { draft, profile } = buildDraft('published')
  const nextErrors = validateBeforeSubmit(draft, profile)
  errors.value = nextErrors
  if (Object.keys(nextErrors).length) {
    formStatus.value = 'error'
    formMessage.value = t('validation')
    focusFirstInvalid()
    return
  }
  saving.value = true
  const result = saveDraft(draft, profile)
  saving.value = false
  if (!result.ok) {
    formStatus.value = 'error'
    formMessage.value = t('storageError')
    return
  }
  sessionComposable.load()
  await navigateTo(localePath('/supplier'))
}

function scrollToSection(id: string) {
  if (!import.meta.client) return
  const section = document.getElementById(id)
  section?.scrollIntoView({
    block: 'start',
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  })
  section
    ?.querySelector<HTMLElement>('input,select,textarea,button')
    ?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="container">
    <div class="page-intro">
      <div class="eyebrow">{{ t('supplierMode') }}</div>
      <h1>{{ t('publishTitle') }}</h1>
      <p>{{ t('publishDesc') }}</p>
    </div>

    <div v-if="!sessionReady || !marketplaceReady" class="ia-aside-card">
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

    <template v-else-if="wrongSupplier">
      <div class="empty">
        <h2>{{ t('wrongSupplier') }}</h2>
        <p>{{ t('loginDemo') }}</p>
        <NuxtLink class="button" :to="supplierAuthLink">{{ t('supplierLogin') }}</NuxtLink>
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
      </div>

      <div class="form-layout">
        <form novalidate @submit.prevent="submitProduct">
          <section id="publish-basic" class="panel">
            <h2>{{ t('basic') }}</h2>
            <div class="form-grid">
              <div class="field">
                <label for="publish-category">{{ t('category') }} <b>*</b></label>
                <select id="publish-category" :value="categoryId" @change="onCategoryChange">
                  <option v-for="category in categories" :key="category.id" :value="category.id">
                    {{ tr(category.name) }}
                  </option>
                </select>
              </div>
              <div class="field">
                <label for="publish-subcategory">{{ t('subcategory') }} <b>*</b></label>
                <select
                  id="publish-subcategory"
                  v-model="subcategoryId"
                  :aria-invalid="Boolean(errors.subcategory_id) || undefined"
                >
                  <option
                    v-for="subcategory in currentCategory.subcategories"
                    :key="subcategory.id"
                    :value="subcategory.id"
                  >
                    {{ tr(subcategory.name) }}
                  </option>
                </select>
                <small class="error">{{ fieldError('subcategory_id') }}</small>
              </div>
              <div class="field">
                <label for="publish-title-zh">{{ t('titleZh') }} <b>*</b></label>
                <input
                  id="publish-title-zh"
                  v-model="titleZh"
                  type="text"
                  :aria-invalid="Boolean(errors.title_zh) || undefined"
                />
                <small class="error">{{ fieldError('title_zh') }}</small>
              </div>
              <div class="field">
                <label for="publish-title-en">{{ t('titleEn') }} <b>*</b></label>
                <input
                  id="publish-title-en"
                  v-model="titleEn"
                  type="text"
                  :aria-invalid="Boolean(errors.title_en) || undefined"
                />
                <small class="error">{{ fieldError('title_en') }}</small>
              </div>
              <div class="field full">
                <label for="publish-description-zh">{{ t('descriptionZh') }} <b>*</b></label>
                <textarea
                  id="publish-description-zh"
                  v-model="descriptionZh"
                  :aria-invalid="Boolean(errors.description_zh) || undefined"
                />
                <small class="error">{{ fieldError('description_zh') }}</small>
              </div>
              <div class="field full">
                <label for="publish-description-en">{{ t('descriptionEn') }} <b>*</b></label>
                <textarea
                  id="publish-description-en"
                  v-model="descriptionEn"
                  :aria-invalid="Boolean(errors.description_en) || undefined"
                />
                <small class="error">{{ fieldError('description_en') }}</small>
              </div>
              <div class="field full">
                <label for="publish-images">{{ t('images') }}</label>
                <input
                  id="publish-images"
                  type="file"
                  multiple
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  @change="onImagesChange"
                />
                <p class="muted" style="margin: 8px 0 0">{{ t('imageHint') }}</p>
                <div v-if="media.length" class="previews">
                  <div v-for="(src, index) in media" :key="index" class="preview">
                    <img :src="src" :alt="t('gallery') + ' ' + (index + 1)" />
                    <small>{{ index === 0 ? t('cover') : index + 1 }}</small>
                    <button type="button" class="link-button" @click="removeImage(index)">
                      {{ t('remove') }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="publish-supplier" class="panel supplier-information">
            <div class="section-head">
              <div>
                <div class="eyebrow">{{ t('identitySupplier') }}</div>
                <h2>{{ t('supplierInformation') }}</h2>
              </div>
              <NuxtLink class="text-link" :to="localePath('/company')">
                {{ t('editCompany') }} →
              </NuxtLink>
            </div>
            <p class="muted">{{ t('supplierFormHint') }}</p>
            <div class="form-grid">
              <div class="field">
                <label for="publish-supplier-company">{{ t('companyName') }} <b>*</b></label>
                <input
                  id="publish-supplier-company"
                  v-model="supplierForm.company"
                  type="text"
                  :aria-invalid="Boolean(errors.supplier_company) || undefined"
                />
                <small class="error">{{ fieldError('supplier_company') }}</small>
              </div>
              <div class="field">
                <label for="publish-supplier-company-en">{{ t('companyEn') }}</label>
                <input
                  id="publish-supplier-company-en"
                  v-model="supplierForm.company_en"
                  type="text"
                />
              </div>
              <div class="field">
                <label for="publish-supplier-country">{{ t('countryRegion') }} <b>*</b></label>
                <select
                  id="publish-supplier-country"
                  v-model="supplierForm.country"
                  :aria-invalid="Boolean(errors.supplier_country) || undefined"
                >
                  <option value="">{{ t('select') }}</option>
                  <option v-for="country in countryOptions" :key="country" :value="country">
                    {{ t(countryKey(country)) }}
                  </option>
                </select>
                <small class="error">{{ fieldError('supplier_country') }}</small>
              </div>
              <div class="field">
                <label for="publish-supplier-contact">{{ t('contact') }} <b>*</b></label>
                <input
                  id="publish-supplier-contact"
                  v-model="supplierForm.contact"
                  type="text"
                  :aria-invalid="Boolean(errors.supplier_contact) || undefined"
                />
                <small class="error">{{ fieldError('supplier_contact') }}</small>
              </div>
              <div class="field">
                <label for="publish-supplier-email">{{ t('email') }} <b>*</b></label>
                <input
                  id="publish-supplier-email"
                  v-model="supplierForm.email"
                  type="email"
                  :aria-invalid="Boolean(errors.supplier_email) || undefined"
                />
                <small class="error">{{ fieldError('supplier_email') }}</small>
              </div>
              <div class="field">
                <label for="publish-supplier-city">{{ t('city') }}</label>
                <input id="publish-supplier-city" v-model="supplierForm.city" type="text" />
              </div>
              <div class="field">
                <label for="publish-supplier-phone">{{ t('phone') }}</label>
                <input id="publish-supplier-phone" v-model="supplierForm.phone" type="tel" />
              </div>
              <div class="field">
                <label for="publish-supplier-website">{{ t('website') }}</label>
                <input
                  id="publish-supplier-website"
                  v-model="supplierForm.website"
                  type="url"
                  :aria-invalid="Boolean(errors.supplier_website) || undefined"
                />
                <small class="error">{{ fieldError('supplier_website') }}</small>
              </div>
              <div class="field full">
                <label for="publish-intro-zh">{{ t('introZh') }}</label>
                <textarea id="publish-intro-zh" v-model="supplierForm.introZh" />
              </div>
              <div class="field full">
                <label for="publish-intro-en">{{ t('introEn') }}</label>
                <textarea id="publish-intro-en" v-model="supplierForm.introEn" />
              </div>
            </div>
          </section>

          <section id="publish-parameters" class="panel">
            <h2>{{ t('parameters') }}</h2>
            <div v-if="categoryId === 'coatings'" class="warning">{{ t('complianceHint') }}</div>
            <div class="form-grid">
              <div
                v-for="field in currentCategory.fields"
                :key="field.key"
                class="field"
                :class="{ full: field.type === 'textarea' }"
              >
                <label :for="'publish-field-' + field.key">
                  {{ tr(field.label) }} <b v-if="field.required">*</b>
                </label>
                <select
                  v-if="field.type === 'enum'"
                  :id="'publish-field-' + field.key"
                  v-model="fieldValues[field.key]"
                  :aria-invalid="Boolean(errors[field.key]) || undefined"
                >
                  <option value="">{{ t('select') }}</option>
                  <option v-for="option in field.options" :key="option.value" :value="option.value">
                    {{ tr(option.label) }}
                  </option>
                </select>
                <textarea
                  v-else-if="field.type === 'textarea'"
                  :id="'publish-field-' + field.key"
                  v-model="fieldValues[field.key]"
                  :aria-invalid="Boolean(errors[field.key]) || undefined"
                />
                <input
                  v-else-if="field.type === 'number'"
                  :id="'publish-field-' + field.key"
                  v-model="fieldValues[field.key]"
                  type="number"
                  min="0.01"
                  step="any"
                  :aria-invalid="Boolean(errors[field.key]) || undefined"
                />
                <input
                  v-else
                  :id="'publish-field-' + field.key"
                  v-model="fieldValues[field.key]"
                  :type="field.type === 'url' ? 'url' : 'text'"
                  :aria-invalid="Boolean(errors[field.key]) || undefined"
                />
                <small class="error">{{ fieldError(field.key) }}</small>
              </div>
            </div>

            <div v-if="categoryId === 'equipment'" style="margin-top: 18px">
              <div v-for="(spec, index) in specs" :key="index" class="dynamic-row">
                <div class="field">
                  <label>{{ t('specKey') }}</label>
                  <input v-model="spec.key" type="text" />
                </div>
                <div class="field">
                  <label>{{ t('specValue') }}</label>
                  <input v-model="spec.value" type="text" />
                </div>
                <button
                  type="button"
                  class="remove"
                  :aria-label="t('remove')"
                  @click="removeSpec(index)"
                >
                  ×
                </button>
              </div>
              <button type="button" class="button secondary" @click="addSpec">
                + {{ t('addSpec') }}
              </button>
            </div>
          </section>

          <section id="publish-certificates" class="panel">
            <h2>{{ t('certs') }}</h2>
            <div v-for="(cert, index) in certs" :key="index" class="dynamic-row cert">
              <div class="field">
                <label :for="'publish-cert-type-' + index">{{ t('certType') }}</label>
                <select :id="'publish-cert-type-' + index" v-model="cert.type">
                  <option v-for="type in CERTIFICATION_TYPES" :key="type" :value="type">
                    {{ type }}
                  </option>
                </select>
              </div>
              <div class="field">
                <label :for="'publish-cert-number-' + index">
                  {{ t('certNumber') }} <b>*</b>
                </label>
                <input
                  :id="'publish-cert-number-' + index"
                  v-model="cert.number"
                  type="text"
                  :aria-invalid="Boolean(errors['cert_number_' + index]) || undefined"
                />
                <small class="error">{{ fieldError('cert_number_' + index) }}</small>
              </div>
              <div class="field cert-file">
                <label :for="'publish-cert-file-' + index">{{ t('certImage') }}</label>
                <input
                  :id="'publish-cert-file-' + index"
                  type="file"
                  accept="image/*"
                  @change="onCertFile(index, $event)"
                />
                <small v-if="cert.image">{{ cert.image }}</small>
              </div>
              <button
                type="button"
                class="remove"
                :aria-label="t('remove')"
                @click="removeCert(index)"
              >
                ×
              </button>
            </div>
            <button type="button" class="button secondary" @click="addCert">
              + {{ t('addCert') }}
            </button>
          </section>

          <section id="publish-trade" class="panel">
            <h2>{{ t('trade') }}</h2>
            <div class="form-grid">
              <div class="field">
                <label for="publish-moq">{{ t('moq') }} <b>*</b></label>
                <input
                  id="publish-moq"
                  v-model="trade.moq"
                  type="number"
                  min="0.01"
                  step="any"
                  :aria-invalid="Boolean(errors.moq) || undefined"
                />
                <small class="error">{{ fieldError('moq') }}</small>
              </div>
              <div class="field">
                <label for="publish-lead">{{ t('leadDays') }} <b>*</b></label>
                <input
                  id="publish-lead"
                  v-model="trade.lead_time"
                  type="number"
                  min="0.01"
                  step="any"
                  :aria-invalid="Boolean(errors.lead_time) || undefined"
                />
                <small class="error">{{ fieldError('lead_time') }}</small>
              </div>
              <div class="field">
                <label for="publish-price-min">{{ t('priceMin') }} <b>*</b></label>
                <input
                  id="publish-price-min"
                  v-model="trade.price_min"
                  type="number"
                  min="0.01"
                  step="any"
                  :aria-invalid="Boolean(errors.price_min) || undefined"
                />
                <small class="error">{{ fieldError('price_min') }}</small>
              </div>
              <div class="field">
                <label for="publish-price-max">{{ t('priceMax') }} <b>*</b></label>
                <input
                  id="publish-price-max"
                  v-model="trade.price_max"
                  type="number"
                  min="0.01"
                  step="any"
                  :aria-invalid="Boolean(errors.price_max) || undefined"
                />
                <small class="error">{{ fieldError('price_max') }}</small>
              </div>
              <div class="field">
                <label for="publish-incoterms">{{ t('terms') }}</label>
                <select id="publish-incoterms" v-model="trade.incoterms">
                  <option value="EXW">EXW</option>
                  <option value="FOB">FOB</option>
                  <option value="CIF">CIF</option>
                </select>
              </div>
              <div class="field">
                <label for="publish-unit">{{ t('unit') }}</label>
                <select id="publish-unit" v-model="trade.unit">
                  <option value="set">{{ t('unit_set') }}</option>
                  <option value="kg">{{ t('unit_kg') }}</option>
                  <option value="service">{{ t('unit_service') }}</option>
                </select>
              </div>
            </div>
          </section>

          <p
            v-if="formMessage"
            :class="formStatus === 'error' ? 'error' : 'success-message'"
            :role="formStatus === 'error' ? 'alert' : 'status'"
          >
            {{ formMessage }}
          </p>
          <p v-if="errorSummary" class="error" role="alert">{{ errorSummary }}</p>
          <div class="form-actions publish-actions">
            <div class="save-state">
              <strong role="status">{{
                draftId ? t('draftSavedInline') : t('draftEditing')
              }}</strong>
              <small>{{ t('draftNextHint') }}</small>
            </div>
            <button
              id="save-draft"
              type="button"
              class="button secondary"
              :disabled="saving"
              @click="saveAsDraft"
            >
              {{ t('saveDraft') }}
            </button>
            <button class="button" type="submit" :disabled="saving">
              {{ t('submitProduct') }} →
            </button>
          </div>
        </form>

        <aside class="form-aside">
          <nav class="steps" :aria-label="t('publishTitle')">
            <button type="button" @click="scrollToSection('publish-basic')">
              {{ t('step1') }}
            </button>
            <button type="button" @click="scrollToSection('publish-supplier')">
              {{ t('stepSupplier') }}
            </button>
            <button type="button" @click="scrollToSection('publish-parameters')">
              {{ t('stepParameters') }}
            </button>
            <button type="button" @click="scrollToSection('publish-certificates')">
              {{ t('stepCertificates') }}
            </button>
            <button type="button" @click="scrollToSection('publish-trade')">
              {{ t('stepTrade') }}
            </button>
          </nav>
          <div class="form-note">
            <h3>{{ t('supplier') }}</h3>
            <p>{{ t('publishDesc') }}</p>
          </div>
          <NuxtLink
            class="text-link"
            :to="localePath('/supplier')"
            style="display: block; margin-top: 20px"
          >
            {{ t('myProducts') }} →
          </NuxtLink>
        </aside>
      </div>
    </template>
  </div>
</template>
