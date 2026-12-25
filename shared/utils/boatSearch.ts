import {
  fleet,
  boatTypes,
  titleOf,
  typeOfBoat,
  isSeries,
  roleOf,
  materials,
  drives,
  referenceCode,
  localValue,
} from './fleet.ts'
import { summaryOf } from '../data/modelNotes.ts'
import { knowledgeTopics } from '../data/knowledge.ts'
import { reading } from '../data/reader.ts'
import type { Boat } from '../types/catalog.ts'

const aliases: Record<string, string> = {
  motorboat: '摩托艇 motorboat watercraft',
  houseboat: '房艇 houseboat',
  sportfishing: '运动钓鱼艇 游钓艇 海钓 boat angling',
  fishing: '渔船 钓鱼艇 fishing boat',
  passenger: '客船 passenger boat',
  yacht: '游艇 motor yacht yachts',
  workboat: '工作船 工程船 工作艇 workboat',
  patrol: '巡逻艇 patrol',
}
function normalize(value: string) {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replaceAll('aluminium', 'aluminum')
    .replaceAll('fibreglass', 'fiberglass')
    .replace(/[‑–—/ _.-]+/g, ' ')
    .trim()
}
const flat = (value: string) => normalize(value).replace(/\s+/g, '')
// Exact type queries select the same group as the menus. A model name,
// paragraph or transliterated brand cannot leak into another group.
const groupAliases: Record<string, string[]> = {
  yacht: [
    '游艇',
    '动力游艇',
    'yacht',
    'yachts',
    'motor yacht',
    'motor yachts',
    'power yacht',
    'power yachts',
  ],
  motorboat: ['摩托艇', 'motorboat', 'motorboats', 'watercraft', '水上摩托与汽车艇'],
  fishing: ['渔船', '钓鱼船', 'fishing boat', 'fishing boats', 'fishing vessel', 'fishing vessels'],
  sportfishing: [
    '游钓艇',
    '运动钓鱼艇',
    '海钓艇',
    'sportfishing',
    'sportfishing boat',
    'sportfishing boats',
  ],
  passenger: ['客船', '乘客艇', 'passenger boat', 'passenger boats'],
  patrol: ['巡逻艇', 'patrol boat', 'patrol boats', 'patrol'],
  workboat: ['工作船', '工作艇', '工程船', 'workboat', 'workboats'],
  houseboat: ['房艇', 'houseboat', 'houseboats'],
}
const exactGroups = new Map(
  boatTypes.flatMap((t) =>
    [t.name.en, t.name.zh, ...(groupAliases[t.id] || [])].map((w) => [flat(w), t.id] as const),
  ),
)
const specific: Record<string, string[]> = {
  轿车艇: ['haifa-qw620'],
  汽车艇: ['haifa-qw620'],
  jetcar: ['haifa-qw620'],
  jetcars: ['haifa-qw620'],
  水上摩托艇: ['haifa-qw320'],
  水上摩托: ['haifa-qw320'],
  pwc: ['haifa-qw320'],
  personalwatercraft: ['haifa-qw320'],
  豪华游艇: ['xigang-115'],
  luxuryyacht: ['xigang-115'],
  luxuryyachts: ['xigang-115'],
  引航艇: ['grandsea-hd-190a'],
  pilotboat: ['grandsea-hd-190a'],
  pilotboats: ['grandsea-hd-190a'],
  双体游艇: ['ow-s60', 'ow-s90'],
  动力双体游艇: ['ow-s60', 'ow-s90'],
  powercatamaran: ['ow-s60', 'ow-s90'],
  powercatamarans: ['ow-s60', 'ow-s90'],
}
const values = (v?: object) => Object.values(v || {}).join(' ')
function searchIndex(b: Boat) {
  const specs =
    b.parameters.specs?.map((r) =>
      [
        localValue(r.key, 'en'),
        localValue(r.key, 'zh'),
        localValue(r.value, 'en'),
        localValue(r.value, 'zh'),
      ].join(' '),
    ) || []
  const code = flat(referenceCode(b))
  const title = flat([b.id, titleOf(b, 'en'), titleOf(b, 'zh')].join(' '))
  const corpus = flat(
    [
      title,
      values(typeOfBoat(b)),
      summaryOf(b, 'en'),
      summaryOf(b, 'zh'),
      aliases[roleOf(b)],
      b.parameters.length ? b.parameters.length + ' m' : '',
      values(materials[b.parameters.material || '']),
      values(drives[b.parameters.power || '']),
      code,
      ...specs,
    ].join(' '),
  )
  return { code, title, corpus }
}
const index = new Map(fleet.map((b) => [b.id, searchIndex(b)]))
export function boatScore(b: Boat, value: string) {
  const q = normalize(value.slice(0, 100))
  if (!q) return 1
  const compact = flat(q)
  const group = exactGroups.get(compact)
  if (group) return roleOf(b) === group ? 100 : 0
  if (Object.hasOwn(specific, compact)) return specific[compact]!.includes(b.id) ? 100 : 0
  const { code, title, corpus } = index.get(b.id) || searchIndex(b)
  if (code === compact || flat(b.id) === compact) return 100
  if (title.includes(compact)) return 65
  // A model code in another model's comparison paragraph is not a match.
  if (/^[a-z]+\d+[a-z]*$/.test(compact)) return 0
  if (corpus.includes(compact)) return 40
  const words = q.split(/\s+/).slice(0, 12)
  return words.every((term) => corpus.includes(term))
    ? 10 + words.filter((term) => title.includes(term)).length
    : 0
}
// A model used in a worked example may not appear in the article headline.
// Only include model references that resolve to the published fleet.
const guideSearch = knowledgeTopics.map((guide) => {
  const boats = (reading[guide.slug]?.ids || []).flatMap((id) => {
    const boat = fleet.find((b) => b.id === id)
    return boat ? [boat.id, referenceCode(boat)] : []
  })
  return {
    guide,
    fields: [
      guide.slug,
      guide.title.en,
      guide.title.zh,
      guide.description.en,
      guide.description.zh,
      ...boats,
    ].map(flat),
  }
})
export function matchingGuides(q: string) {
  const terms = normalize(q.slice(0, 100)).split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return guideSearch
    .filter(({ fields }) => terms.every((term) => fields.some((field) => field.includes(term))))
    .map(({ guide }) => guide)
}
export type BoatFilters = {
  q: string
  type: string
  materials: string[]
  power: string[]
  min: string
  max: string
  only: boolean
  sort: string
}
const word = (v: unknown) => (typeof v === 'string' ? v.slice(0, 100).trim() : '')
function decimal(v: unknown) {
  const s = word(v)
  return /^\d{1,4}(\.\d{1,6})?$/.test(s) ? s : ''
}
export function boatFilters(query: Record<string, unknown>): BoatFilters {
  const q = word(query.q)
  const sort = word(query.sort)
  return {
    q,
    type:
      boatTypes.find((t) => t.id === (word(query.subcategory) || word(query.p_boat_type)))?.id ||
      '',
    materials: [...new Set(word(query.p_material).split(','))].filter((k) =>
      Object.hasOwn(materials, k),
    ),
    power: [...new Set(word(query.p_power).split(','))].filter((k) => Object.hasOwn(drives, k)),
    min: decimal(query.min_length),
    max: decimal(query.max_length),
    only: query.models === '1',
    sort: ['updated', 'length-asc', 'length-desc', 'relevance'].includes(sort)
      ? sort
      : q
        ? 'relevance'
        : 'updated',
  }
}
export function filterQuery(f: BoatFilters) {
  const query: Record<string, string> = {}
  if (f.q.trim()) query.q = f.q.trim().slice(0, 100)
  if (f.type) query.subcategory = f.type
  if (f.materials.length) query.p_material = f.materials.join(',')
  if (f.power.length) query.p_power = f.power.join(',')
  if (f.min) query.min_length = f.min
  if (f.max) query.max_length = f.max
  if (f.only) query.models = '1'
  if (f.sort !== (query.q ? 'relevance' : 'updated')) query.sort = f.sort
  return query
}
// Only catalogue fields travel to the RFQ. Notes, personal data and
// arbitrary query parameters are never copied from the URL.
export function quoteFromFilters(f: BoatFilters) {
  const query = filterQuery(f)
  delete query.sort
  delete query.models
  delete query.q
  return { category: 'boats', from: 'filters', ...query }
}
export function filterBrief(query: Record<string, unknown>) {
  if (query.from !== 'filters' || query.category !== 'boats') return
  const f = boatFilters(query)
  if (!f.type && !f.min && !f.max && !f.materials.length && !f.power.length) return
  const build = (lang: 'en' | 'zh') => {
    const zh = lang === 'zh'
    const specs = [
      boatTypes.find((item) => item.id === f.type)?.name[lang],
      f.min && f.max
        ? f.min + '–' + f.max + ' m'
        : f.min
          ? '≥ ' + f.min + ' m'
          : f.max
            ? '≤ ' + f.max + ' m'
            : '',
      f.materials.map((k) => materials[k]?.[lang]).join(zh ? '或' : ' or '),
      f.power.map((k) => drives[k]?.[lang]).join(zh ? '或' : ' or '),
    ]
      .filter(Boolean)
      .join(zh ? '，' : ', ')
    return zh
      ? '想找符合以下条件的船艇（' +
          specs +
          '）。请推荐接近的型号，说明与这些条件的差异，并提供配置和交期。'
      : 'I am looking for a boat with these requirements (' +
          specs +
          '). Please suggest the closest models, note any differences and include equipment and lead time.'
  }
  return { en: build('en'), zh: build('zh') }
}
export function matchingBoats(f: BoatFilters) {
  const scored = fleet
    .map((boat) => ({ boat, score: boatScore(boat, f.q) }))
    .filter(({ boat: p, score }) => {
      const { length, material, power } = p.parameters
      return (
        score > 0 &&
        (!f.type || roleOf(p) === f.type) &&
        (!f.min || (length != null && length >= Number(f.min))) &&
        (!f.max || (length != null && length <= Number(f.max))) &&
        (!f.only || !isSeries(p)) &&
        (!f.materials.length || f.materials.includes(material || '')) &&
        (!f.power.length || f.power.includes(power || ''))
      )
    })
  return scored
    .sort((a, b) => {
      if (f.sort === 'relevance' && a.score !== b.score) return b.score - a.score
      if (f.sort.startsWith('length-')) {
        const x = a.boat.parameters.length,
          y = b.boat.parameters.length
        if (x == null || y == null) return Number(x == null) - Number(y == null)
        if (x !== y) return (x - y) * (f.sort === 'length-asc' ? 1 : -1)
      }
      return b.boat.updated_at.localeCompare(a.boat.updated_at)
    })
    .map((r) => r.boat)
}
