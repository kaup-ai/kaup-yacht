<script setup lang="ts">
import { categories } from '#shared/data/taxonomy'

const { t } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const inquiryLink = useInquiryLink()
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
        <h2>{{ t('footerCategories') }}</h2>
        <NuxtLink
          v-for="category in categories"
          :key="category.id"
          :to="localePath('/categories/' + category.slug)"
        >
          {{ tr(category.name) }}
        </NuxtLink>
      </div>
      <div>
        <h2>{{ t('footerResources') }}</h2>
        <NuxtLink :to="localePath('/products')">{{ t('siteNavProducts') }}</NuxtLink>
        <NuxtLink :to="localePath('/knowledge')">{{ t('siteNavKnowledge') }}</NuxtLink>
        <NuxtLink :to="localePath('/news')">{{ t('navNews') }}</NuxtLink>
        <NuxtLink :to="localePath('/exhibitions')">{{ t('navShows') }}</NuxtLink>
        <NuxtLink :to="inquiryLink">{{ t('siteNavRfq') }}</NuxtLink>
      </div>
      <div>
        <h2>{{ t('footerSupport') }}</h2>
        <NuxtLink :to="localePath('/knowledge/rfq-export-delivery-checklist')">{{
          t('checklist')
        }}</NuxtLink>
        <NuxtLink :to="localePath('/shortlist')">{{ t('shortlist') }}</NuxtLink>
        <NuxtLink :to="localePath('/about')">{{ t('aboutNav') }}</NuxtLink>
        <NuxtLink :to="localePath('/privacy')">{{ t('privacyNav') }}</NuxtLink>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>{{ t('footerCopyright') }}</span>

      <LocaleSwitcher />
    </div>
  </footer>
</template>
