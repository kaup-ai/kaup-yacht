<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'
import { products } from '#shared/data/products'
import { suppliers } from '#shared/data/suppliers'
import { knowledgeTopics } from '#shared/data/knowledge'
import type {
  Certification,
  CategoryField,
  LocalizedText,
  ProductSpec,
} from '#shared/types/catalog'
import { productPrimaryImage, relatedProducts, showProductSupplier } from '#shared/utils/catalog'

const route = useRoute()
const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()

const slug = computed(() => String(route.params.slug))
const product = computed(() => products.find((entry) => entry.slug === slug.value))
if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found' })
}

const category = computed(() => categories.find((entry) => entry.id === product.value?.category_id))
const title = computed(() =>
  product.value ? tr({ zh: product.value.i18n.zh.title, en: product.value.i18n.en.title }) : '',
)
const description = computed(() =>
  product.value
    ? tr({ zh: product.value.i18n.zh.description, en: product.value.i18n.en.description })
    : '',
)
const activeImage = ref(productPrimaryImage(product.value))
const showCert = ref(false)
const selectedCert = ref<Certification | null>(null)
const related = computed(() => (product.value ? relatedProducts(products, product.value, 3) : []))
const relatedGuides = computed(() =>
  product.value
    ? knowledgeTopics
        .filter((topic) => topic.categorySlug === product.value?.category_id)
        .slice(0, 3)
    : [],
)
const supplier = computed(() =>
  suppliers.find((entry) => entry.slug === product.value?.supplier.supplierSlug),
)
const supplierProductCount = computed(() =>
  product.value
    ? products.filter(
        (entry) => entry.supplier.supplierSlug === product.value?.supplier.supplierSlug,
      ).length
    : 0,
)
const specs = computed<ProductSpec[]>(() => product.value?.parameters.specs || [])
const hasPrice = computed(() => {
  const min = Number(product.value?.trade?.price_min)
  return Number.isFinite(min) && min > 0
})
const priceText = computed(() => {
  const trade = product.value?.trade
  const min = Number(trade?.price_min)
  const max = Number(trade?.price_max)
  if (!Number.isFinite(min) || min <= 0) return ''
  const upper = Number.isFinite(max) ? max : min
  return '$' + min.toLocaleString('en-US') + ' – $' + upper.toLocaleString('en-US')
})
const complianceMissing = computed(() => {
  if (!product.value || category.value?.id !== 'coatings') return false
  return category.value.fields.some(
    (field) => !String(product.value?.compliance?.[field.key] ?? '').trim(),
  )
})
const supplierVerifiedLabel = computed(() => {
  const verified = product.value?.supplier.verified
  if (verified === true) return t('verified')
  if (verified === false) return t('unverified')
  return t('brochureListed')
})
const activeIndex = computed(() => {
  if (!product.value) return 0
  return Math.max(0, product.value.media.indexOf(activeImage.value))
})

watch(
  () => product.value?.slug,
  () => {
    if (product.value) {
      activeImage.value = productPrimaryImage(product.value)
      showCert.value = false
      selectedCert.value = null
    }
  },
)

useYachtSeo({
  title: computed(() => title.value + ' | KAUP YACHT'),
  description: computed(() => description.value.slice(0, 160)),
  path: () => '/products/' + (product.value?.slug || ''),
  index: false,
  image: productPrimaryImage(product.value),
})

function selectImage(src: string) {
  activeImage.value = src
}

function openCertificate(cert: Certification) {
  selectedCert.value = cert
  showCert.value = true
}

function closeCertificate() {
  showCert.value = false
  selectedCert.value = null
}

function isLocalized(value: unknown): value is LocalizedText {
  return (
    typeof value === 'object' &&
    value !== null &&
    'zh' in value &&
    'en' in value &&
    typeof (value as LocalizedText).zh === 'string' &&
    typeof (value as LocalizedText).en === 'string'
  )
}

function formatFieldValue(field: CategoryField, value: unknown) {
  if (isLocalized(value)) return tr(value)
  if (value === null || value === undefined || value === '') return t('missing')
  const option = field.options.find((entry) => entry.value === String(value))
  return option ? tr(option.label) : String(value)
}

function formatSpec(value: ProductSpec['value']) {
  if (isLocalized(value)) return tr(value)
  if (value === null || value === undefined || value === '') return t('missing')
  return String(value)
}

function unitLabel(unit?: string) {
  if (!unit) return ''
  return ['set', 'kg', 'service'].includes(unit) ? t('unit_' + unit) : unit
}
</script>

<template>
  <div v-if="product && category">
    <div class="ia-breadcrumbs container">
      <NuxtLink :to="localePath('/')">{{ t('siteNavHome') }}</NuxtLink>
      <span>/</span>
      <NuxtLink :to="localePath('/categories/' + category.slug)">
        {{ tr(category.name) }}
      </NuxtLink>
      <span>/</span>
      <span>{{ title }}</span>
    </div>

    <div class="container">
      <div class="detail-top">
        <div>
          <div class="gallery-main">
            <img :src="activeImage" :alt="title" />
            <span class="gallery-count" aria-live="polite">
              {{ activeIndex + 1 }} / {{ product.media.length }}
            </span>
          </div>
          <div class="thumbnails">
            <button
              v-for="(src, index) in product.media"
              :key="src"
              type="button"
              :class="{ selected: src === activeImage }"
              :aria-label="t('productGalleryImage') + ' ' + (index + 1)"
              @click="selectImage(src)"
            >
              <img :src="src" alt="" :loading="index < 6 ? 'eager' : 'lazy'" decoding="async" />
            </button>
          </div>
        </div>

        <section class="detail-info">
          <div class="eyebrow">{{ tr(category.name) }}</div>
          <h1>{{ title }}</h1>
          <div class="cert-row">
            <span v-for="cert in product.certifications" :key="cert.type" class="badge">
              {{ cert.type }}
            </span>
            <span v-if="!product.certifications.length" class="badge">
              {{ t('productQuoteOnly') }}
            </span>
          </div>

          <div v-if="hasPrice" class="price-panel">
            <div class="muted">{{ t('price') }} · {{ product.trade?.currency || 'USD' }}</div>
            <div class="price">{{ priceText }}</div>
          </div>
          <div v-else class="price-panel quote">
            <div class="muted">{{ t('pricing') }}</div>
            <div class="price">{{ t('priceOnRequest') }}</div>
          </div>

          <div v-if="product.trade" class="detail-trade">
            <div>
              <small>{{ t('moq') }}</small>
              <strong>{{ product.trade.moq }} {{ unitLabel(product.trade.unit) }}</strong>
            </div>
            <div>
              <small>{{ t('lead') }}</small>
              <strong>{{ product.trade.lead_time }} {{ t('days') }}</strong>
            </div>
            <div>
              <small>{{ t('terms') }}</small>
              <strong>{{ product.trade.incoterms.join(' / ') }}</strong>
            </div>
          </div>
          <div v-else class="detail-trade single">
            <div>
              <small>{{ t('commercialTerms') }}</small>
              <strong>{{ t('confirmByInquiry') }}</strong>
            </div>
          </div>

          <NuxtLink
            class="button full-width"
            :to="{ path: localePath('/rfq'), query: { product: product.id } }"
          >
            {{ t('productRequestQuote') }} →
          </NuxtLink>
        </section>
      </div>

      <div class="detail-bottom">
        <div>
          <div class="ia-callout" :class="{ warning: category.id === 'boats' }">
            {{ category.id === 'boats' ? t('productBrochureNotice') : t('productDemoNotice') }}
          </div>

          <section class="panel">
            <h2>{{ t('description') }}</h2>
            <p class="product-description">{{ description }}</p>
          </section>

          <section class="panel">
            <h2>{{ t('parameters') }}</h2>
            <table class="param-table">
              <tbody>
                <template v-if="category.id !== 'coatings'">
                  <tr v-for="field in category.fields" :key="field.key">
                    <th scope="row">{{ tr(field.label) }}</th>
                    <td>{{ formatFieldValue(field, product.parameters?.[field.key]) }}</td>
                  </tr>
                </template>
                <template v-else>
                  <tr v-for="field in category.fields.slice(0, 2)" :key="field.key">
                    <th scope="row">{{ tr(field.label) }}</th>
                    <td>{{ formatFieldValue(field, product.compliance?.[field.key]) }}</td>
                  </tr>
                </template>
                <tr v-for="(spec, index) in specs" :key="index">
                  <th scope="row">{{ formatSpec(spec.key) }}</th>
                  <td>{{ formatSpec(spec.value) }}</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section class="panel">
            <h2>{{ t('certs') }}</h2>
            <div v-if="product.certifications.length" class="cert-row">
              <button
                v-for="cert in product.certifications"
                :key="cert.type + cert.number"
                type="button"
                class="cert-button"
                @click="openCertificate(cert)"
              >
                <strong>{{ cert.type }}</strong>
                <small>{{ cert.number }}</small>
              </button>
            </div>
            <p v-else class="muted">
              {{ product.supplier.verified === null ? t('certNotListed') : t('noData') }}
            </p>
          </section>

          <section v-if="category.id === 'coatings'" class="panel compliance-panel">
            <h2>{{ t('compliance') }}</h2>
            <div v-if="complianceMissing" class="warning">{{ t('missingCompliance') }}</div>
            <table class="param-table">
              <tbody>
                <tr v-for="field in category.fields" :key="field.key">
                  <th scope="row">{{ tr(field.label) }}</th>
                  <td>
                    <a
                      v-if="field.key === 'msds' && product.compliance.msds"
                      class="text-link"
                      :href="product.compliance.msds"
                      target="_blank"
                      rel="noopener"
                    >
                      {{ t('viewMsds') }} ↗
                    </a>
                    <template v-else>
                      {{ formatFieldValue(field, product.compliance?.[field.key]) }}
                    </template>
                  </td>
                </tr>
              </tbody>
            </table>
            <p class="muted" style="margin-top: 20px">{{ t('complianceHint') }}</p>
          </section>
        </div>

        <aside>
          <section v-if="showProductSupplier(product)" class="panel supplier-card">
            <div class="supplier-mark">
              {{
                String(product.supplier.name.en || product.supplier.name.zh || 'S')
                  .charAt(0)
                  .toUpperCase()
              }}
            </div>
            <div class="eyebrow">{{ t('supplierInfo') }}</div>
            <h3 style="margin-top: 10px">{{ tr(product.supplier.name) }}</h3>
            <div class="ia-badge-row">
              <span class="badge">{{ supplierVerifiedLabel }}</span>
              <DemoBadge v-if="supplier?.demo" :label="t('supplierDemoProfile')" />
              <DemoBadge v-else :label="t('supplierBrochureSource')" tone="brochure" />
            </div>
            <p style="margin-top: 18px">
              {{ product.supplier.country || t('brochureSource') }}
              <br />
              {{ t('activeProducts') }}：{{ supplierProductCount }}
            </p>
            <NuxtLink
              v-if="supplier"
              class="button secondary full-width"
              :to="localePath('/suppliers/' + supplier.slug)"
            >
              {{ t('viewDetails') }} →
            </NuxtLink>
            <NuxtLink
              class="button full-width"
              style="margin-top: 10px"
              :to="{ path: localePath('/rfq'), query: { product: product.id } }"
            >
              {{ t('contactSupplier') }} →
            </NuxtLink>
          </section>
          <NuxtLink
            v-else
            class="button full-width"
            :to="{ path: localePath('/rfq'), query: { product: product.id } }"
          >
            {{ t('productRequestQuote') }} →
          </NuxtLink>
          <section v-if="relatedGuides.length" class="panel" style="margin-top: 18px">
            <div class="eyebrow">KNOWLEDGE</div>
            <h3 style="margin-top: 8px">{{ t('categoryKnowledge') }}</h3>
            <div>
              <NuxtLink
                v-for="guide in relatedGuides"
                :key="guide.slug"
                :to="localePath('/knowledge/' + guide.slug)"
                style="display: block; padding: 8px 0; font-size: 13px"
              >
                {{ tr(guide.title) }} →
              </NuxtLink>
            </div>
          </section>
        </aside>
      </div>

      <section v-if="related.length" class="section">
        <SectionHead eyebrow="RELATED" :title="t('related')" />
        <div class="product-grid">
          <ProductCard v-for="entry in related" :key="entry.id" :product="entry" />
        </div>
      </section>
    </div>

    <div
      v-if="showCert && selectedCert"
      class="ia-modal-backdrop"
      role="presentation"
      tabindex="-1"
      @click.self="closeCertificate"
      @keydown.esc="closeCertificate"
    >
      <div class="ia-modal panel" role="dialog" aria-modal="true" :aria-label="t('certificate')">
        <div class="modal-body">
          <h2>{{ t('certificate') }}</h2>
          <h3>{{ selectedCert.type }}</h3>
          <p>{{ selectedCert.number }}</p>
          <p>{{ t('certificateHint') }}</p>
          <button type="button" class="button secondary" @click="closeCertificate">
            {{ t('close') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
