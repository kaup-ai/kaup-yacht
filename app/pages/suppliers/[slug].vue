<script setup lang="ts">
import { countryKey } from '~/utils/accountOptions'
import { suppliers } from '#shared/data/suppliers'
import { categories } from '#shared/data/taxonomy'
import { products } from '#shared/data/products'

const route = useRoute()
const { t } = useI18n()
const { tr, isZh } = useLocalized()
const cityNames: Record<string, string> = {
  Qingdao: '青岛',
  Weihai: '威海',
  Dalian: '大连',
  Shanghai: '上海',
}
const localePath = useLocalePath()

const slug = computed(() => String(route.params.slug))
const supplier = computed(() => suppliers.find((entry) => entry.slug === slug.value))
if (!supplier.value) {
  throw createError({ statusCode: 404, statusMessage: 'Supplier not found' })
}
const current = computed(() => supplier.value!)
const supplierProducts = computed(() =>
  products.filter((product) => product.supplier.supplierSlug === current.value.slug),
)
const relatedSuppliers = computed(() =>
  suppliers
    .filter(
      (entry) =>
        entry.slug !== current.value.slug &&
        entry.primaryCategories.some((category) =>
          current.value.primaryCategories.includes(category),
        ),
    )
    .slice(0, 3),
)
const pending = computed(() => current.value.source === 'brochure')

useYachtSeo({
  title: computed(
    () => tr(current.value.name) + ' | ' + t('supplierDirectoryTitle') + ' | KAUP YACHT',
  ),
  description: computed(() => tr(current.value.description) || t('supplierDirectoryDesc')),
  path: () => '/suppliers/' + current.value.slug,
  index: false,
  image: current.value.image,
})

function showLocalized(value: { zh: string; en: string } | null | undefined) {
  if (!value || !value.zh || !value.en) return t('supplierNotProvided')
  return tr(value)
}

function showString(value: string | null | undefined) {
  return value && value.trim() ? value : t('supplierNotProvided')
}

function categoryName(id: string) {
  const category = categories.find((entry) => entry.id === id)
  return category ? tr(category.name) : id
}
</script>

<template>
  <div v-if="supplier">
    <div class="ia-breadcrumbs container">
      <NuxtLink :to="localePath('/')">{{ t('siteNavHome') }}</NuxtLink>
      <span>/</span>
      <NuxtLink :to="localePath('/suppliers')">{{ t('siteNavSuppliers') }}</NuxtLink>
      <span>/</span>
      <span>{{ tr(current.name) }}</span>
    </div>

    <section class="ia-page-head">
      <div class="container">
        <div>
          <div class="eyebrow">{{ t('supplierDetailEyebrow') }}</div>
          <h1>{{ tr(current.name) }}</h1>
          <p>{{ showLocalized(current.description) }}</p>
          <div class="ia-badge-row" style="margin-top: 18px">
            <span v-if="pending" class="badge badge-brochure">
              {{ t('supplierPendingConfirmation') }}
            </span>
            <span v-else class="badge badge-demo">{{ t('supplierVerifiedDemo') }}</span>
            <DemoBadge
              :label="pending ? t('supplierBrochureSource') : t('supplierDemoProfile')"
              :tone="pending ? 'brochure' : 'demo'"
            />
          </div>
        </div>
        <div class="ia-hero-panel">
          <img :src="current.image" :alt="tr(current.name)" />
        </div>
      </div>
    </section>

    <section class="ia-section container">
      <div class="ia-split">
        <div class="ia-aside-card">
          <h2>{{ t('supplierPrimaryCapability') }}</h2>
          <div class="ia-chip-list">
            <span v-for="name in current.primaryCategories" :key="name" class="ia-chip">
              {{ categoryName(name) }}
            </span>
          </div>

          <table class="ia-meta-table" style="margin-top: 20px">
            <tbody>
              <tr>
                <th scope="row">{{ t('businessType') }}</th>
                <td>{{ showLocalized(current.businessType) }}</td>
              </tr>
              <tr>
                <th scope="row">{{ t('countryRegion') }}</th>
                <td>
                  {{
                    [
                      current.country && t(countryKey(current.country)),
                      current.city && isZh ? cityNames[current.city] || current.city : current.city,
                    ]
                      .filter(Boolean)
                      .join(' · ') || t('supplierNotProvided')
                  }}
                </td>
              </tr>
              <tr>
                <th scope="row">{{ t('supplierQualitySystems') }}</th>
                <td>
                  {{
                    current.qualitySystems.length
                      ? current.qualitySystems.join(' / ')
                      : t('supplierNotProvided')
                  }}
                </td>
              </tr>
              <tr>
                <th scope="row">{{ t('supplierMarkets') }}</th>
                <td>
                  {{
                    current.markets.length
                      ? current.markets.map((entry) => tr(entry)).join(' / ')
                      : t('supplierNotProvided')
                  }}
                </td>
              </tr>
              <tr>
                <th scope="row">{{ t('supplierLeadTime') }}</th>
                <td>{{ showString(current.leadTime) }}</td>
              </tr>
              <tr>
                <th scope="row">{{ t('supplierProductsCountLabel') }}</th>
                <td>{{ supplierProducts.length }}</td>
              </tr>
            </tbody>
          </table>

          <h3>{{ t('supplierProcesses') }}</h3>
          <ul v-if="current.processes.length" class="ia-list">
            <li v-for="entry in current.processes" :key="entry.en">{{ tr(entry) }}</li>
          </ul>
          <p v-else class="ia-note">{{ t('supplierNotProvided') }}</p>

          <h3>{{ t('supplierInspection') }}</h3>
          <ul v-if="current.inspection.length" class="ia-list">
            <li v-for="entry in current.inspection" :key="entry.en">{{ tr(entry) }}</li>
          </ul>
          <p v-else class="ia-note">{{ t('supplierNotProvided') }}</p>
        </div>

        <aside class="ia-aside-card">
          <div class="ia-badge-row">
            <span class="ia-supplier-mark">
              {{
                String(current.name.en || current.name.zh || 'S')
                  .charAt(0)
                  .toUpperCase()
              }}
            </span>
            <div>
              <h3 style="margin: 0">{{ tr(current.name) }}</h3>
              <div class="ia-note">
                {{ pending ? t('supplierBrochureSource') : t('supplierDemoProfile') }}
              </div>
            </div>
          </div>
          <div class="ia-callout" :class="{ warning: pending }" style="margin-top: 18px">
            {{ pending ? t('supplierSourceNote') : t('supplierDemoNote') }}
          </div>
          <NuxtLink
            class="button full-width"
            style="margin-top: 18px"
            :to="{ path: localePath('/rfq') }"
          >
            {{ t('generalRfq') }} →
          </NuxtLink>
          <NuxtLink
            class="button secondary full-width"
            style="margin-top: 10px"
            :to="localePath('/suppliers')"
          >
            {{ t('supplierBackToDirectory') }}
          </NuxtLink>
        </aside>
      </div>
    </section>

    <section class="section container">
      <SectionHead
        eyebrow="PRODUCTS"
        :title="t('supplierProductsTitle')"
        :description="tr(current.name)"
      >
        <NuxtLink class="text-link" :to="localePath('/products')">
          {{ t('viewAllProducts') }} →
        </NuxtLink>
      </SectionHead>
      <div v-if="supplierProducts.length" class="product-grid">
        <ProductCard v-for="product in supplierProducts" :key="product.id" :product="product" />
      </div>
      <div v-else class="ia-empty">
        <p>{{ t('noProducts') }}</p>
      </div>
    </section>

    <section v-if="relatedSuppliers.length" class="ia-section ia-section-muted">
      <div class="container">
        <SectionHead
          eyebrow="RELATED"
          :title="t('supplierRelatedTitle')"
          :description="t('supplierDirectoryDesc')"
        />
        <div class="ia-grid ia-grid-3">
          <SupplierCard v-for="entry in relatedSuppliers" :key="entry.slug" :supplier="entry" />
        </div>
      </div>
    </section>
  </div>
</template>
