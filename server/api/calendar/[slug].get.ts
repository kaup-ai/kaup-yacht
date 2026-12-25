import { exhibitions } from '#shared/data/shows'
import { calendarFile } from '#shared/utils/calendar'
export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')
  const show = exhibitions.find((s) => s.slug === slug)
  if (!show) throw createError({ statusCode: 404, statusMessage: 'Show not found' })
  const lang = getQuery(event).lang === 'zh' ? 'zh' : 'en'
  setResponseHeaders(event, {
    'Content-Type': 'text/calendar; charset=utf-8',
    'Content-Disposition': 'attachment; filename="' + show.slug + '-' + lang + '.ics"',
    'X-Robots-Tag': 'noindex',
  })
  return calendarFile(show, lang)
})
