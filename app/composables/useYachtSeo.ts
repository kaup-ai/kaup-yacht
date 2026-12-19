import type { MaybeRefOrGetter } from 'vue'
import { toValue } from 'vue'
import { DEFAULT_SITE_URL, absoluteUrl } from '#shared/utils/seo'

interface SeoOptions {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  path: MaybeRefOrGetter<string>
  index?: boolean
  image?: string
  type?: 'website' | 'article'
  jsonLd?: MaybeRefOrGetter<Record<string, unknown> | Record<string, unknown>[] | undefined>
}

export { absoluteUrl }

export function useYachtSeo(options: SeoOptions) {
  const config = useRuntimeConfig()
  const { locale } = useI18n()
  const siteUrl = String(config.public.siteUrl || DEFAULT_SITE_URL).replace(/\/$/, '')
  const pagePath = computed(() => toValue(options.path))
  const canonical = computed(() => absoluteUrl(siteUrl, String(locale.value), pagePath.value))
  const english = computed(() => absoluteUrl(siteUrl, 'en', pagePath.value))
  const chinese = computed(() => absoluteUrl(siteUrl, 'zh', pagePath.value))
  const shareImage = computed(() => siteUrl + (options.image || '/og-kaup-yacht.webp'))
  const robots =
    options.index === true
      ? 'index, follow, max-snippet:-1, max-image-preview:large'
      : 'noindex, follow, max-image-preview:large'
  const jsonLd = computed(() => toValue(options.jsonLd))

  useHead(() => ({
    title: toValue(options.title),
    htmlAttrs: { lang: locale.value === 'zh' ? 'zh-CN' : 'en' },
    link: [
      { rel: 'canonical', href: canonical.value },
      { rel: 'alternate', hreflang: 'en', href: english.value },
      { rel: 'alternate', hreflang: 'zh-CN', href: chinese.value },
      { rel: 'alternate', hreflang: 'x-default', href: english.value },
    ],
    meta: [
      { name: 'description', content: toValue(options.description) },
      { name: 'robots', content: robots },
      { property: 'og:type', content: options.type || 'website' },
      { property: 'og:site_name', content: 'KAUP YACHT' },
      { property: 'og:locale', content: locale.value === 'zh' ? 'zh_CN' : 'en_US' },
      { property: 'og:title', content: toValue(options.title) },
      { property: 'og:description', content: toValue(options.description) },
      { property: 'og:url', content: canonical.value },
      { property: 'og:image', content: shareImage.value },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: toValue(options.title) },
      { name: 'twitter:description', content: toValue(options.description) },
      { name: 'twitter:image', content: shareImage.value },
    ],
    script: jsonLd.value
      ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd.value) }]
      : [],
  }))
}
