import { news, exhibitions } from '../data/editorial.ts'
import type { Show } from '../types/catalog.ts'

export function storyFor(value: unknown) {
  return news.find((s) => s.slug === value) || exhibitions.find((s) => s.slug === value)
}
export function storyPath(entry: { slug: string }) {
  return (exhibitions.some((s) => s.slug === entry.slug) ? '/exhibitions/' : '/news/') + entry.slug
}
export function printDate(date: string, locale: string, end?: string): string {
  // Different ICU releases insert different spaces in formatRange().
  // Keep published all-day dates identical during server and client rendering.
  const parts = (s: string) => s.split('-').map(Number) as [number, number, number]
  const [year, month, day] = parts(date)
  const sameMonth = end && end.slice(0, 7) === date.slice(0, 7)
  const range = sameMonth && date !== end ? day + '–' + parts(end)[2] : String(day)
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]
  const label =
    locale === 'zh'
      ? year + '年' + month + '月' + range + '日'
      : range + ' ' + months[month - 1] + ' ' + year
  if (end && !sameMonth) return label + ' – ' + printDate(end, locale)
  return label
}
export function showStatus(show: Show, now: number) {
  const dates = new Intl.DateTimeFormat('sv-SE', {
    timeZone: show.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
  const today = dates.format(now)
  return today > show.end ? 'past' : today < show.date ? 'next' : 'current'
}
export function displayShows(now: number) {
  return [...exhibitions].sort((a, b) => {
    const prev = showStatus(a, now) === 'past'
    const old = showStatus(b, now) === 'past'
    if (prev !== old) return prev ? 1 : -1
    return (prev ? -1 : 1) * a.date.localeCompare(b.date)
  })
}
export function matchStories(q: string) {
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return terms.length
    ? [...news, ...exhibitions].filter((s) => {
        const text = [
          s.title,
          s.summary,
          'city' in s ? s.city : s.topic,
          'focus' in s ? s.focus : undefined,
        ]
          .flatMap((v) => (v ? [v.zh, v.en] : []))
          .concat(s.sourceName, s.slug)
          .join(' ')
          .toLowerCase()
        return terms.every((term) => text.includes(term))
      })
    : []
}
