import type { MaybeRefOrGetter } from 'vue'
import { toValue } from 'vue'
import { publicRoot, allowIndexing, isIndexablePath, absoluteUrl } from '#shared/utils/seo'

interface SeoOptions {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  path: MaybeRefOrGetter<string>
  index?: MaybeRefOrGetter<boolean>
  image?: MaybeRefOrGetter<string>
  type?: 'website' | 'article'
  jsonLd?: MaybeRefOrGetter<Record<string, unknown> | Record<string, unknown>[] | undefined>
}

export { absoluteUrl }

export function useYachtSeo(options: SeoOptions) {
  const config = useRuntimeConfig()
  const { locale } = useI18n()
  const siteUrl = publicRoot(config.public.siteUrl)
  const pagePath = computed(() => toValue(options.path))
  const canonical = computed(() => absoluteUrl(siteUrl, String(locale.value), pagePath.value))
  const english = computed(() => absoluteUrl(siteUrl, 'en', pagePath.value))
  const chinese = computed(() => absoluteUrl(siteUrl, 'zh', pagePath.value))
  const shareImage = computed(() => {
    const image = toValue(options.image)
    return siteUrl + (image && !image.endsWith('.svg') ? image : '/og-kaup-yacht.webp')
  })
  const route = useRoute()
  const robots = computed(() => {
    const isVariant = Object.keys(route.query).some(
      (key) => !(key === 'page' && pagePath.value === '/products?page=' + String(route.query.page)),
    )
    if (
      !isVariant &&
      allowIndexing(config.public) &&
      toValue(options.index) === true &&
      isIndexablePath(pagePath.value)
    )
      return 'index, follow, max-snippet:-1, max-image-preview:large'
    return 'noindex, follow, max-image-preview:large'
  })
  const jsonLd = computed(() => toValue(options.jsonLd))
  const headline = computed(() => {
    const title = toValue(options.title)
    return title.length > 60 ? title.replace(/ \| KAUP YACHT$/, '') : title
  })
  const excerpt = computed(() => {
    const text = toValue(options.description).replace(/\s+/g, ' ').trim()
    if (text.length <= 160) return text
    const first = text.match(/^.{40,156}?[。！？.!?](?:\s|$)/u)
    return first?.[0].trim() || text.slice(0, 156).replace(/\s+\S*$/, '') + '…'
  })

  useHead(() => ({
    title: headline.value,
    htmlAttrs: { lang: locale.value === 'zh' ? 'zh-CN' : 'en' },
    link: [
      { rel: 'canonical', href: canonical.value },
      { rel: 'alternate', hreflang: 'en', href: english.value },
      { rel: 'alternate', hreflang: 'zh-CN', href: chinese.value },
      { rel: 'alternate', hreflang: 'x-default', href: english.value },
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: locale.value === 'zh' ? '御海行选型指南' : 'KAUP YACHT buyer guides',
        href: absoluteUrl(siteUrl, locale.value, '/feed.xml'),
      },
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: locale.value === 'zh' ? '御海行行业新闻' : 'KAUP YACHT industry news',
        href: absoluteUrl(siteUrl, locale.value, '/news.xml'),
      },
    ],
    meta: [
      { name: 'description', content: excerpt.value },
      { name: 'robots', content: robots.value },
      { property: 'og:image:alt', content: headline.value },
      { name: 'twitter:image:alt', content: headline.value },
      { property: 'og:locale:alternate', content: locale.value === 'zh' ? 'en_US' : 'zh_CN' },
      { property: 'og:type', content: options.type || 'website' },
      { property: 'og:site_name', content: 'KAUP YACHT' },
      { property: 'og:locale', content: locale.value === 'zh' ? 'zh_CN' : 'en_US' },
      { property: 'og:title', content: headline.value },
      { property: 'og:description', content: excerpt.value },
      { property: 'og:url', content: canonical.value },
      { property: 'og:image', content: shareImage.value },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: headline.value },
      { name: 'twitter:description', content: excerpt.value },
      { name: 'twitter:image', content: shareImage.value },
    ],
    script: jsonLd.value
      ? [
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(jsonLd.value).replace(/</g, '\\u003c'),
          },
        ]
      : [],
  }))
}
