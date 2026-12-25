import { categories as source } from './taxonomy.ts'
import type { Product, Subcategory, LocalizedText } from '../types/catalog.ts'

// Display, filters and inquiry validation use the same vocabulary. Imported
// subcategory IDs stay intact, including the early series-only brochures.
export const boatTypes: Subcategory[] = [
  { id: 'yacht', name: { en: 'Yachts', zh: '游艇' } },
  { id: 'fishing', name: { en: 'Fishing vessels', zh: '渔船与钓鱼船' } },
  { id: 'sportfishing', name: { en: 'Sportfishing boats', zh: '游钓艇' } },
  { id: 'workboat', name: { en: 'Workboats & pilot boats', zh: '工作船与引航艇' } },
  { id: 'passenger', name: { en: 'Passenger boats', zh: '客船与观光船' } },
  { id: 'motorboat', name: { en: 'Watercraft & jet cars', zh: '摩托艇（含汽车艇）' } },
  { id: 'patrol', name: { en: 'Patrol boats', zh: '巡逻与执法艇' } },
  { id: 'houseboat', name: { en: 'Houseboats', zh: '房艇' } },
]
const overview = {
  en: 'Yachts, fishing and passenger boats, workboats, patrol boats, houseboats, personal watercraft and jet cars',
  zh: '游艇、渔船、游钓艇、客船、工作船、巡逻艇、房艇及摩托艇（含汽车艇）',
}
export const categories = source.map((c) =>
  c.id === 'boats'
    ? { ...c, subcategories: boatTypes, description: overview, summary: overview }
    : c,
)

const kinds: Record<string, LocalizedText> = {
  'xigang-115': { en: 'Luxury yacht', zh: '豪华游艇' },
  'ow-s60': { en: 'Power catamaran', zh: '动力双体游艇' },
  'ow-s90': { en: 'Hybrid power catamaran', zh: '混合动力双体游艇' },
  'haifa-qw320': { en: 'Personal watercraft', zh: '水上摩托艇' },
  'haifa-qw620': { en: 'Jet car', zh: '汽车艇' },
  'grandsea-hd-190a': { en: 'Pilot boat', zh: '引航艇' },
  'grandsea-al-1500w': { en: 'Utility catamaran', zh: '双体工作船' },
  'grandsea-hd-2400': { en: 'Sightseeing boat', zh: '观光客船' },
  'grandsea-hd-p2230': { en: 'Commercial fishing vessel', zh: '商用渔船' },
  'grandsea-hd-p1600': { en: 'Stern trawler', zh: '尾拖网渔船' },
  'grandsea-hd-p2600': { en: 'Longliner', zh: '延绳钓渔船' },
  'grandsea-al-1800w': { en: 'Landing craft', zh: '登陆工作船' },
  'poseidon-landing-craft': { en: 'Landing craft', zh: '登陆艇' },
  'poseidon-fire-rescue': { en: 'Fire & rescue boat', zh: '消防救援艇' },
  'poseidon-wind-om': { en: 'Wind farm service vessel', zh: '风电运维船' },
  'poseidon-maritime-enforcement': { en: 'Maritime enforcement', zh: '海事执法艇' },
  'poseidon-fisheries': { en: 'Fisheries patrol', zh: '渔政船' },
  'poseidon-customs': { en: 'Customs patrol', zh: '海关缉私艇' },
  'poseidon-pontoon': { en: 'Sightseeing pontoon', zh: '浮筒观光船' },
  'poseidon-fishing': { en: 'Fishing boat', zh: '钓鱼船' },
}
const kindByGroup: Record<string, LocalizedText> = {
  yacht: { en: 'Yacht', zh: '游艇' },
  fishing: { en: 'Fishing vessel', zh: '渔船' },
  sportfishing: { en: 'Sportfishing boat', zh: '游钓艇' },
  patrol: { en: 'Patrol boat', zh: '巡逻艇' },
  passenger: { en: 'Passenger boat', zh: '客船' },
  houseboat: { en: 'Houseboat', zh: '房艇' },
}
const seriesRoles: Record<string, string> = {
  'poseidon-house': 'houseboat',
  'poseidon-passenger': 'passenger',
  'poseidon-pontoon': 'passenger',
  'poseidon-border-patrol': 'patrol',
  'poseidon-maritime-enforcement': 'patrol',
  'poseidon-customs': 'patrol',
  'poseidon-fisheries': 'patrol',
  'poseidon-fire-rescue': 'workboat',
  'poseidon-wind-om': 'workboat',
  'poseidon-landing-craft': 'workboat',
}
export function roleOf(p: Pick<Product, 'id' | 'subcategory_id'>) {
  return seriesRoles[p.id] || p.subcategory_id
}
export function typeOfBoat(p: Pick<Product, 'id' | 'subcategory_id'>) {
  const role = roleOf(p)
  return kinds[p.id] || kindByGroup[role] || boatTypes.find((b) => b.id === role)?.name
}
export function titleOf(p: Pick<Product, 'id' | 'i18n'>, lang: string) {
  if (p.id === 'xigang-115' && lang !== 'zh') return 'Xigang 115 ft Luxury Yacht'
  return p.i18n[lang === 'zh' ? 'zh' : 'en'].title
}
