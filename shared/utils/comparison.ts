import type { Boat, LocaleCode, LocalizedText } from '../types/catalog.ts'
import {
  type Unit,
  findSpec,
  isSeries,
  lengthOf,
  localValue,
  materialOf,
  referenceCode,
  specLength,
  typeOfBoat,
} from './fleet.ts'

type Cell = { value: string; basis?: string }
type Field = { key: string; read: (boat: Boat, lang: LocaleCode, unit: Unit) => Cell }
const text = (value: string, basis?: string): Cell => ({ value, basis })
function fromSource(key: string, names: string[], length = false): Field {
  return {
    key,
    read: (boat, lang, unit) => {
      const spec = findSpec(boat, ...names)
      if (!spec) return text('')
      const value = length
        ? specLength(boat, unit, localValue(spec.key, 'en'))
        : localValue(spec.value, lang)
      return text(value, localValue(spec.key, lang))
    },
  }
}

// Keep the brochure's definition beside every measure. A recommended engine is
// not the fitted engine, and a seat count does not establish passenger capacity.
const speed = fromSource('compareSpeed', [
  'Max speed',
  'Maximum speed',
  'Design speed',
  'Top speed',
  'Brochure-listed speed',
])
export function sourceSpeed(boat: Boat, language: LocaleCode) {
  const stated = speed.read(boat, language, 'm')
  if (stated.value) return stated
  if (isSeries(boat) || boat.parameters.speed == null) return text('')
  const key = boat.id.startsWith('haifa-')
    ? { en: 'Design speed', zh: '设计航速' }
    : { en: 'Listed speed', zh: '资料航速' }
  return text(boat.parameters.speed + ' kn', key[language])
}
const fields: Field[] = [
  { key: 'categoryBoat', read: (boat, lang) => text(typeOfBoat(boat)?.[lang] || '') },
  fromSource('compareUse', ['Primary uses', 'Primary missions']),
  { key: 'lengthLabel', read: (boat, _lang, unit) => text(lengthOf(boat, unit)) },
  fromSource('compareSeries', ['Series length range']),
  fromSource('compareWidth', ['Beam', 'Overall width after conversion'], true),
  fromSource('compareDraft', ['Draft', 'Average draft', 'Design draft', 'Midship draft'], true),
  { key: 'boatMaterial', read: (boat, lang) => text(materialOf(boat, lang)) },
  fromSource('comparePeople', [
    'Passenger capacity',
    'Seating',
    'Seats',
    'Complement',
    'Persons on board',
    'Passengers',
  ]),
  fromSource('compareCabins', [
    'Cabins and crew accommodation',
    'Cabins',
    'Number of cabins',
    'Accommodation',
    'Cabin',
  ]),
  fromSource('comparePropulsion', ['Drive arrangement', 'Drive type']),
  fromSource('compareEngines', [
    'Engines and propulsion',
    'Main engine power',
    'Power',
    'Engines',
    'Recommended power',
    'Engine options',
    'Complete craft engine options',
    'Engine power',
  ]),
  { key: 'compareSpeed', read: sourceSpeed },
  fromSource('compareRange', ['Range', 'Cruising radius', 'Maximum range']),
  fromSource('compareFuel', ['Fuel tank', 'Fuel capacity']),
  fromSource('compareTank', ['Fresh water tank', 'Fresh water capacity']),
  fromSource('compareDisplacement', ['Displacement']),
  fromSource('compareWeight', ['Weight']),
  fromSource('compareCargo', ['Cargo capacity']),
  fromSource('compareFish', ['Fish storage', 'Fish hold volume']),
  fromSource('compareCategory', ['Design category', 'CE category']),
]
export function comparisonRows(boats: Boat[], lang: LocaleCode, unit: Unit) {
  return fields
    .map((field) => {
      const cells = boats.map((boat) => field.read(boat, lang, unit))
      // Determine differences before rounding to feet or translating the labels.
      const values = boats.map((boat) => {
        const cell = field.read(boat, 'en', 'm')
        const numeric = cell.value.match(/^(\d+(?:\.\d+)?)\s*m$/)
        return JSON.stringify([cell.basis, numeric ? Number(numeric[1]) : cell.value])
      })
      return { key: field.key, cells, different: new Set(values).size > 1 }
    })
    .filter((row) => row.cells.some((c) => c.value))
}

// Only ask about core selection facts, never assume that a missing option
// belongs on an unrelated boat. A series needs a specific model first.
export function confirmationRequest(boats: Boat[]): LocalizedText | undefined {
  const requests: LocalizedText[] = []
  for (const boat of boats) {
    const code = referenceCode(boat)
    if (isSeries(boat)) {
      requests.push({
        en: code + ' — propose a specific model with dimensions and a general arrangement plan.',
        zh: code + '，请推荐具体型号并附主要尺寸和总布置图。',
      })
      continue
    }
    const ask: LocalizedText[] = []
    if (!findSpec(boat, 'Beam', 'Overall width after conversion'))
      ask.push({ en: 'overall beam', zh: '全宽' })
    if (!materialOf(boat, 'en')) ask.push({ en: 'hull material', zh: '船体材质' })
    if (!findSpec(boat, 'Draft', 'Average draft', 'Design draft', 'Midship draft'))
      ask.push({ en: 'draft at operating load', zh: '运营载荷下的吃水' })
    if (
      !findSpec(
        boat,
        'Passenger capacity',
        'Seating',
        'Seats',
        'Complement',
        'Persons on board',
        'Passengers',
      )
    )
      ask.push({ en: 'passenger and crew limits', zh: '载客与船员人数上限' })
    if (ask.length)
      requests.push({
        en: code + ' — ' + ask.map((x) => x.en).join(', ') + '.',
        zh: code + '，请确认' + ask.map((x) => x.zh).join('、') + '。',
      })
  }
  if (!requests.length) return
  return {
    en: [
      'Please quote each model separately and confirm the following details for the proposed configurations.',
      ...requests.map((x) => x.en),
    ].join('\n'),
    zh: ['请逐款报价，并按推荐配置核对以下资料。', ...requests.map((x) => x.zh)].join('\n'),
  }
}
