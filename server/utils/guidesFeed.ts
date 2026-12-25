import { news } from '#shared/data/editorial'
import { knowledgeTopics } from '#shared/data/knowledge'
import { absoluteUrl, publicRoot, xmlText } from '#shared/utils/seo'
import type { LocaleCode } from '#shared/types/catalog'
import type { H3Event } from 'h3'

export function guidesFeed(
  event: H3Event,
  lang: LocaleCode,
  section: 'knowledge' | 'news' = 'knowledge',
) {
  const root = publicRoot(useRuntimeConfig(event).public.siteUrl)
  const isNews = section === 'news'
  const feed = absoluteUrl(root, lang, isNews ? '/news.xml' : '/feed.xml')
  const index = absoluteUrl(root, lang, '/' + section)
  const title = isNews
    ? lang === 'zh'
      ? '御海行 · 船艇行业新闻'
      : 'KAUP YACHT · Marine industry news'
    : lang === 'zh'
      ? '御海行 · 船艇采购指南'
      : 'KAUP YACHT · Boat buying guides'
  const items = isNews
    ? news.map((i) => ({ slug: i.slug, title: i.title, description: i.summary }))
    : knowledgeTopics.slice().sort((a, b) => b.order - a.order)
  const description = isNews
    ? lang === 'zh'
      ? '行业公告、设备动态及其对选船和询价的影响。'
      : 'Marine news and what it means for your next boat purchase.'
    : lang === 'zh'
      ? '船型对比、配置核查与交付清单。'
      : 'Compare boat specifications and prepare a clearer inquiry.'
  setResponseHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>',
    '<title>' +
      title +
      '</title><link>' +
      xmlText(index) +
      '</link><description>' +
      description +
      '</description><language>' +
      (lang === 'zh' ? 'zh-CN' : 'en') +
      '</language>',
    '<atom:link href="' + xmlText(feed) + '" rel="self" type="application/rss+xml"/>',
    ...items.map((topic) => {
      const url = xmlText(index + '/' + topic.slug)
      return (
        '<item><title>' +
        xmlText(topic.title[lang]) +
        '</title><link>' +
        url +
        '</link><guid isPermaLink="true">' +
        url +
        '</guid><description>' +
        xmlText(topic.description[lang]) +
        '</description></item>'
      )
    }),
    '</channel></rss>',
  ].join('\n')
}
