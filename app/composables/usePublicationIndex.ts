import type { Show, Briefing } from '#shared/types/catalog'
import { absoluteUrl, publicRoot } from '#shared/utils/seo'
import { storyPath } from '#shared/utils/publications'
export function usePublicationIndex(path: '/news' | '/exhibitions', entries: Show[] | Briefing[]) {
  const { t, locale } = useI18n()
  const { tr } = useLocalized()
  const base = publicRoot(useRuntimeConfig().public.siteUrl)
  const link = (p: string) => absoluteUrl(base, locale.value, p)
  const prefix = path.slice(1) + 'Page'
  useYachtSeo({
    title: () => t(prefix + 'Title') + ' | KAUP YACHT',
    description: () => t(prefix + 'Desc'),
    path,
    index: true,
    image: entries[0]?.image,
    jsonLd: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          url: link(path),
          name: t(prefix + 'Title'),
          inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: entries.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: tr(s.title),
              url: link(storyPath(s)),
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t('siteNavHome'), item: link('/') },
            { '@type': 'ListItem', position: 2, name: t(prefix + 'Title'), item: link(path) },
          ],
        },
      ],
    }),
  })
}
