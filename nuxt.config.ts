import { fileURLToPath } from 'node:url'
import { fleet, retiredSamples } from './shared/data/inventory'
const productionSite = process.env.VERCEL_ENV === 'production'
const inventory = fileURLToPath(new URL('./shared/data/inventory.ts', import.meta.url))

export default defineNuxtConfig({
  // Resolve the projection at build time. The input files remain local to the
  // build, instead of shipping them to run filter/map in every buyer's browser.
  watch: [
    'shared/data/products.ts',
    'shared/data/suppliers.ts',
    'shared/data/buyerCategories.ts',
    'shared/data/inventory.ts',
  ],
  vite: {
    plugins: [
      {
        name: 'kaup-public-inventory',
        enforce: 'pre',
        load(id) {
          if (id.split('?')[0] === inventory)
            return (
              'export const fleet=' +
              JSON.stringify(fleet) +
              ';export const retiredSamples=' +
              JSON.stringify(retiredSamples)
            )
        },
      },
    ],
  },
  compatibilityDate: '2026-06-30',
  devtools: { enabled: false },
  modules: ['@nuxt/ui', '@nuxt/content', '@nuxtjs/i18n', '@nuxt/eslint'],
  ui: {
    fonts: false,
  },
  css: ['~/assets/css/main.css', '~/assets/css/buyers.css'],
  runtimeConfig: {
    inquiryEndpoint: '',
    inquiryToken: '',
    public: {
      inquiryMode: process.env.VERCEL_ENV ? 'disabled' : 'local',
      siteUrl: productionSite ? 'https://kaupyachtcom.vercel.app' : '',
      previewOnly: !productionSite,
    },
  },
  i18n: {
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'zh', language: 'zh-CN', name: '中文', file: 'zh.json' },
    ],
    langDir: 'locales',
    detectBrowserLanguage: false,
  },
  routeRules: {
    '/api/**': { cors: false },
  },
  typescript: {
    strict: true,
    typeCheck: false,
  },
  nitro: {
    prerender: {
      crawlLinks: false,
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#102c40' },
      ],
    },
  },
})
