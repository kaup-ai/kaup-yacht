import type { Show, LocaleCode } from '../types/catalog.ts'
import { issueDate } from '../data/editorial.ts'

function escapeText(value: string) {
  return value
    .replaceAll('\\', '\\\\')
    .replace(/\r\n?|\n/g, '\\n')
    .replace(/([;,])/g, '\\$1')
}
// RFC 5545 counts bytes per physical line, including the continuation space.
function fold(line: string) {
  const utf8 = new TextEncoder()
  let used = 0,
    result = ''
  for (const c of line) {
    const bytes = utf8.encode(c).length
    if (used + bytes > 75) {
      result += '\r\n '
      used = 1
    }
    result += c
    used += bytes
  }
  return result
}
export function calendarFile(show: Show, lang: LocaleCode) {
  const exclusive = new Date(show.end + 'T00:00:00Z')
  exclusive.setUTCDate(exclusive.getUTCDate() + 1)
  const compact = (s: string) => s.replaceAll('-', '')
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KAUP YACHT//Boat shows//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:' + show.slug + '@kaupyachtcom.vercel.app',
    'DTSTAMP:' + compact(issueDate) + 'T000000Z',
    'DTSTART;VALUE=DATE:' + compact(show.date),
    'DTEND;VALUE=DATE:' + compact(exclusive.toISOString().slice(0, 10)),
    'SUMMARY:' + escapeText(show.title[lang]),
    'LOCATION:' + escapeText(show.location[lang] + ', ' + show.city[lang]),
    'DESCRIPTION:' +
      escapeText(
        (lang === 'zh'
          ? '出发前请核对主办方日程。'
          : 'Check the organizer’s schedule before travel.') +
          '\n' +
          show.source,
      ),
    'URL:' + show.source,
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ]
    .map(fold)
    .join('\r\n')
}
