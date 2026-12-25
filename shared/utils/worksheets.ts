import type { LocalizedText } from '../types/catalog.ts'
import { boatFor, beamOf } from './fleet.ts'
import { reading } from '../data/reader.ts'

function text(en: string, zh: string): LocalizedText {
  return { en, zh }
}

type InputKind = 'number' | 'count' | 'zero'
type Input = { label: LocalizedText; example: string; kind: InputKind }
const field = (en: string, zh: string, example: string, kind: InputKind = 'number'): Input => ({
  label: text(en, zh),
  example,
  kind,
})
type Total = { label: LocalizedText; value: string }
interface Worksheet {
  title: LocalizedText
  fields: Input[]
  totals: (v: [number, number, number, number]) => Total[]
  note: LocalizedText
  validate?: (v: [number, number, number, number]) => LocalizedText | undefined
}
function total(en: string, zh: string, n: number, unit: string): Total {
  return { label: text(en, zh), value: String(Number(n.toFixed(3))) + ' ' + unit }
}
const sailing = [
  field('One way (nmi)', '单程距离（海里）', '9'),
  field('Transit speed (kn)', '航行速度（节）', '18'),
]
const tools: Record<string, Worksheet> = {
  's60-s90-berth-planning': {
    title: text('Compare your berth with the S60 and S90', '用您的泊位尺寸对照 S60 和 S90'),
    fields: [
      field('Berth length (m)', '泊位长度（米）', '30'),
      field('Clear width (m)', '泊位净宽（米）', '10'),
    ],
    totals: ([length, width]) =>
      ['ow-s60', 'ow-s90'].flatMap((id) => {
        const boat = boatFor(id)
        if (!boat?.parameters.length) return []
        const beam = parseFloat(beamOf(boat, 'm'))
        if (!Number.isFinite(beam)) return []
        const name = id.slice(3).toUpperCase()
        return [
          total(
            name + ' · Length difference',
            name + ' · 长度差',
            length - boat.parameters.length,
            'm',
          ),
          total(name + ' · Width difference', name + ' · 宽度差', width - beam, 'm'),
        ]
      }),
    note: text(
      'Berth minus published hull dimensions. A negative value indicates a shortfall. Have the marina check projections, fenders and required clearances before choosing a boat.',
      '用泊位尺寸减去手册尺寸，负数表示不足。请码头结合突出部件、护舷和所需净距核实，不能仅凭差值判断可否停泊。',
    ),
  },
  'pilot-boat-radius-and-range': {
    title: text('Plan a pilot transfer shift', '估算接送班次'),
    fields: [
      ...sailing,
      field('Round trips', '往返次数', '6', 'count'),
      field('Standby per trip (min)', '每次等候（分钟）', '20', 'zero'),
    ],
    totals: ([leg, speed, trips, standby]) => [
      total('Return distance, all trips', '往返总距离', leg * 2 * trips, 'nmi'),
      total('Underway', '航行时间', (leg * 2 * trips) / speed, 'h'),
      total('Standby', '等候时间', (standby * trips) / 60, 'h'),
      total('Shift time', '合计用时', (leg * 2 * trips) / speed + (standby * trips) / 60, 'h'),
    ],
    note: text(
      'Assumes the same transit speed each way. Ask for fuel use at each operating point and include time for harbor restrictions and delays separately.',
      '往返航速按同一数值计算。另计港内限速及延误时间，向船厂索取分工况油耗。',
    ),
  },
  'landing-craft-deck-load': {
    title: text('Add up the shipment mass', '核算本批货物总重'),
    fields: [
      field('Machine (t)', '设备（吨）', '12'),
      field('Support frame (t)', '支架（吨）', '0.8', 'zero'),
      field('All accessories (t)', '附件合计（吨）', '1.2', 'zero'),
    ],
    totals: ([machine, frame, extra]) => [
      total('Frame and accessories', '支架及附件', frame + extra, 't'),
      total('Shipment total', '货物总重', machine + frame + extra, 't'),
    ],
    note: text(
      'A weight total alone cannot establish ramp capacity, deck point loads or stability. Request a vessel-specific loading review.',
      '总重无法说明跳板承载、甲板集中载荷或稳性。请厂方按具体船型核对装载方案。',
    ),
  },
  'sportfishing-fuel-and-range': {
    title: text('Separate transit and fishing hours', '分开计算航行与垂钓时间'),
    fields: [
      { ...sailing[0]!, example: '32' },
      { ...sailing[1]!, example: '16' },
      field('Time fishing (h)', '垂钓时长（小时）', '4', 'zero'),
    ],
    totals: ([leg, speed, fish]) => [
      total('Return distance', '往返总距离', leg * 2, 'nmi'),
      total('Underway', '航行时间', (leg * 2) / speed, 'h'),
      total('Transit and fishing', '航行与垂钓合计', (leg * 2) / speed + fish, 'h'),
    ],
    note: text(
      'Travel time assumes an even speed both ways. Fuel use needs load-specific data, reserve and generator use.',
      '按往返匀速估算。核算油耗还需载荷对应的实测数据、储备及发电机消耗。',
    ),
  },
  'fish-hold-volume-and-catch-weight': {
    title: text('Compare net catch with packed cargo', '区分净鱼重量与装箱总重'),
    fields: [
      field('Number of boxes', '箱数', '600', 'count'),
      field('Net per box (kg)', '每箱净重（千克）', '30'),
      field('Gross per box (kg)', '每箱毛重（千克）', '35'),
      field('Outer volume per box (m³)', '每箱外廓体积（立方米）', '0.08'),
    ],
    validate: ([, net, gross]) =>
      gross < net
        ? text('Packed weight must include the net catch.', '每箱毛重不能小于净重。')
        : undefined,
    totals: ([boxes, net, gross, space]) => [
      total('Net catch', '净鱼总重', (boxes * net) / 1000, 't'),
      total('Packed cargo', '包装后总重', (boxes * gross) / 1000, 't'),
      total('Combined box volume', '箱体总体积', boxes * space, 'm³'),
    ],
    note: text(
      'External box volume excludes gaps and access space. Ask the builder to verify hatch dimensions, stowage and allowable load.',
      '外廓体积之和未计箱间空隙和通道。请船厂核实舱口尺寸、积载方案及允许载重。',
    ),
  },
}
export function worksheet(slug: string) {
  return Object.hasOwn(tools, slug) ? tools[slug] : undefined
}
export function evaluateSheet(slug: string, entries: string[]) {
  const sheet = worksheet(slug)
  if (
    !sheet ||
    entries.length !== sheet.fields.length ||
    entries.some((v) => typeof v !== 'string' || !v.trim())
  )
    return {}
  const invalid = text(
    'Use up to three decimal places with a decimal point and no thousands separator. Counts must be positive whole numbers.',
    '请填写非负数，最多三位小数。数量必须为正整数。',
  )
  const nums = entries.map((v) => v.trim().replace(/^(\d*),(\d{1,2})$/, '$1.$2'))
  if (
    nums.some(
      (v, i) =>
        !/^(?:\d{1,5}(?:\.\d{1,3})?|\.\d{1,3})$/.test(v) ||
        (sheet.fields[i]?.kind === 'count' && !Number.isSafeInteger(Number(v))),
    )
  )
    return { error: invalid }
  if (nums.some((v, i) => Number(v) === 0 && sheet.fields[i]?.kind !== 'zero'))
    return {
      error: text(
        'Only time on standby, fishing hours or additional cargo can be zero.',
        '只有等候、垂钓时长、支架及附件可以填零。',
      ),
    }
  const values = nums.map(Number) as [number, number, number, number]
  const error = sheet.validate?.(values)
  if (error) return { error }
  const result = sheet.totals(values)
  if (!result.length) return {}
  const summary = (lang: 'en' | 'zh') =>
    sheet.fields.map((f, i) => f.label[lang] + ' ' + values[i]).join(' · ')
  return { result, inputs: text(summary('en'), summary('zh')) }
}
export function worksheetQuestion(slug: string, entries: string[]) {
  const input = evaluateSheet(slug, entries).inputs
  const template = reading[slug]?.template
  if (!input || !template) return
  return text(
    'My planning figures\n' + input.en + '\n\n' + template.en,
    '我的计划数据\n' + input.zh + '\n\n' + template.zh,
  )
}
