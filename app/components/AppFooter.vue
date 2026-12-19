<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'

const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
</script>

<template>
  <footer>
    <div class="container footer-grid footer-grid-wide">
      <div>
        <NuxtLink :to="localePath('/')" class="footer-brand">
          {{ t('brand') }} <span>{{ t('brandCn') }}</span>
        </NuxtLink>
        <p>{{ t('footerTag') }}</p>
        <p class="footer-notice">{{ t('footerNotice') }}</p>
      </div>
      <div>
        <h4>{{ t('footerCategories') }}</h4>
        <NuxtLink
          v-for="category in categories"
          :key="category.id"
          :to="localePath('/categories/' + category.slug)"
        >
          {{ tr(category.name) }}
        </NuxtLink>
      </div>
      <div>
        <h4>{{ t('footerResources') }}</h4>
        <NuxtLink :to="localePath('/products')">{{ t('siteNavProducts') }}</NuxtLink>
        <NuxtLink :to="localePath('/suppliers')">{{ t('siteNavSuppliers') }}</NuxtLink>
        <NuxtLink :to="localePath('/knowledge')">{{ t('siteNavKnowledge') }}</NuxtLink>
        <NuxtLink :to="localePath('/news')">{{ t('siteNavNews') }}</NuxtLink>
        <NuxtLink :to="localePath('/exhibitions')">{{ t('siteNavExhibitions') }}</NuxtLink>
        <NuxtLink :to="localePath('/rfq')">{{ t('siteNavRfq') }}</NuxtLink>
      </div>
      <div>
        <h4>{{ t('footerSupport') }}</h4>
        <NuxtLink :to="localePath('/publish')">{{ t('siteNavPublish') }}</NuxtLink>
        <NuxtLink :to="localePath('/supplier')">{{ t('siteNavSupplierProducts') }}</NuxtLink>
        <NuxtLink :to="localePath('/inbox')">{{ t('siteNavInbox') }}</NuxtLink>
        <NuxtLink :to="localePath('/company')">{{ t('siteNavCompany') }}</NuxtLink>
        <NuxtLink :to="localePath('/my-rfq')">{{ t('siteNavMyRfq') }}</NuxtLink>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>{{ t('footerCopyright') }}</span>
      <span>kaupyacht.com</span>
      <LocaleSwitcher />
    </div>
  </footer>
</template>
