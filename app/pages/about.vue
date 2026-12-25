<script setup lang="ts">
import { publicRoot, absoluteUrl } from '#shared/utils/seo'
import { fleet, isSeries } from '#shared/utils/fleet'
const { t, locale } = useI18n()
const { tr } = useLocalized()
const localePath = useLocalePath()
const root = publicRoot(useRuntimeConfig().public.siteUrl)
const title = { en: 'About KAUP YACHT', zh: '关于御海行' }
const desc = {
  en: 'KAUP YACHT helps you compare boats from China, check the details that matter on your route and request a quote for one or more models.',
  zh: '御海行帮助船艇采购方、运营团队与经销商按航线和用途选船，对比配置，一次提交多款船型的询价需求。',
}
const stages = [
  {
    name: { en: 'Choose a starting point', zh: '从任务或型号开始' },
    body: {
      en: 'Start with the route, berth, payload and number of people. If you have an existing boat, include the model, build year and the component you want to replace.',
      zh: '先说明航线、泊位、载荷和人数。若为已有船艇配套，请注明型号、年份和拟更换的部件。',
    },
    href: '/products',
    label: 'boatIndex',
  },
  {
    name: { en: 'Compare like for like', zh: '按同一条件比较' },
    body: {
      en: 'Save up to six options and check length, beam, draft and machinery side by side. Keep passenger capacity separate from berths, and design speed separate from speed at your working load.',
      zh: '保存最多六个方案，并排比较船长、船宽、吃水和动力。载员与床位分开核对，设计航速与实际载荷下的工作航速也要分别确认。',
    },
    href: '/shortlist',
    label: 'seeList',
  },
  {
    name: { en: 'Prepare one request', zh: '一次提交多款需求' },
    body: {
      en: 'Use a model page or start with a category. List quantities and the delivery port, then request an itemized equipment list, performance conditions and a drawing revision for each boat.',
      zh: '从型号页或类目开始，分别列出数量与交货港。请船厂逐款给出分项设备清单、性能条件和带版本号的图纸。',
    },
    href: '/rfq',
    label: 'generalRfq',
  },
]
useYachtSeo({
  title: () =>
    tr({
      en: 'About KAUP YACHT | Boat sourcing and inquiries',
      zh: '关于御海行｜船艇选型、资料核对与询价',
    }),
  path: '/about',
  description: () => tr(desc),
  image: '/images/categories/boats-detail.webp',
  index: true,
  jsonLd: () => ({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: absoluteUrl(root, locale.value, '/about'),
    name: tr(title),
    description: tr(desc),
    about: { '@type': 'Organization', name: 'KAUP YACHT', alternateName: '御海行', url: root },
  }),
})
</script>
<template>
  <div>
    <section class="ia-page-head">
      <div class="container">
        <div>
          <div class="eyebrow">{{ t('heroCaption') }}</div>
          <h1>{{ tr(title) }}</h1>
          <p>{{ tr(desc) }}</p>
          <NuxtLink class="button" :to="localePath('/rfq')">{{ t('contactNav') }} ↗</NuxtLink>
        </div>
        <div class="ia-hero-panel">
          <img
            alt=""
            src="/images/categories/boats-detail.webp"
            v-bind="mediaSize('/images/categories/boats-detail.webp')"
            fetchpriority="high"
          />
        </div>
      </div>
    </section>
    <div class="container">
      <div class="method">
        <section v-for="(s, i) in stages" :key="s.href">
          <div class="eyebrow">0{{ i + 1 }}</div>
          <h2>{{ tr(s.name) }}</h2>
          <p>{{ tr(s.body) }}</p>
          <NuxtLink class="text-link" :to="localePath(s.href)">{{ t(s.label) }} →</NuxtLink>
        </section>
      </div>
      <section class="panel evidence">
        <h2>{{ tr({ en: 'How we present boat data', zh: '我们如何整理船艇资料' }) }}</h2>
        <p>
          {{ t('modelCount', { count: fleet.filter((b) => !isSeries(b)).length }) }} ·
          {{ t('seriesCount', { count: fleet.filter(isSeries).length }) }}
        </p>
        <p>
          {{
            tr({
              en: 'The catalogue draws on builder brochures and model sheets. Images may show optional equipment. A series overview describes possible uses. It cannot establish the specification of an individual hull. Ask for a dated drawing, a current quotation and the applicable documents for your intended operation.',
              zh: '目录依据厂家手册与型号资料整理，图片可能包含选装设备。系列介绍说明可选用途，具体船艇仍需核对对应型号。建议索取带日期的图纸、有效报价和适用文件。',
            })
          }}
        </p>
        <p>
          {{
            tr({
              en: 'Spotted a mismatch? Include the model code, the field and your document revision in an inquiry so the entry can be checked.',
              zh: '若发现差异，请在询盘中提供型号、字段和手头资料的版本，方便我们核对。',
            })
          }}
        </p>
        <NuxtLink class="text-link" :to="localePath('/knowledge')"
          >{{ t('homeAllGuides') }} →</NuxtLink
        >
      </section>
      <QuoteBand />
    </div>
  </div>
</template>
<style scoped>
.ia-page-head .button {
  margin-top: 22px;
}
.method {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 38px;
  margin: 52px 0;
}
.method section {
  border-top: 2px solid #09686a;
  padding-top: 22px;
}
.method h2,
.evidence h2 {
  font-size: 23px;
  font-weight: 620;
  line-height: 1.28;
  margin: 12px 0;
}
.method p,
.evidence p {
  color: #385468;
  line-height: 1.75;
  font-size: 16px;
}
.evidence a {
  color: var(--ocean);
  font-weight: 600;
}
.evidence {
  margin-bottom: 36px;
}
@media (max-width: 780px) {
  .method {
    grid-template-columns: 1fr;
    gap: 24px;
    margin: 25px 0;
  }
}
</style>
