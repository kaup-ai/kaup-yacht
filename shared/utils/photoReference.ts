import { galleryOf, referenceCode } from './fleet.ts'
import { galleryView } from '../data/gallery.ts'
import type { Boat } from '../types/catalog.ts'

// A stable gallery filename survives reordering. Accept only an exact
// visible image of the selected model, never a path or arbitrary URL.
export function photoId(src: string) {
  return src.slice(src.lastIndexOf('/') + 1).replace(/\.webp$/, '')
}
export function photoReference(boat: Boat | undefined, value: unknown) {
  if (!boat || typeof value !== 'string' || !value || value.length > 110) return
  const visible = galleryOf(boat)
  const index = visible.findIndex((src) => photoId(src) === value)
  const src = visible[index]
  if (!src) return
  const view = galleryView(boat.id, src)?.name
  const ref = referenceCode(boat)
  const label = {
    en: ['Image ' + (index + 1) + ' / ' + visible.length, view?.en].filter(Boolean).join(' · '),
    zh: ['第 ' + (index + 1) + ' 张 / 共 ' + visible.length + ' 张', view?.zh]
      .filter(Boolean)
      .join(' · '),
  }
  const question = {
    en:
      'For ' +
      ref +
      ' (' +
      label.en +
      ', ' +
      value +
      '), please confirm which features shown are included in the proposed configuration. Please list optional items separately and share the matching drawing or equipment list.',
    zh:
      '我在看 ' +
      ref +
      '（' +
      label.zh +
      '，图号 ' +
      value +
      '）。请确认图中哪些配置包含在本次方案里，单列选配项目，并提供对应的布置图或设备清单。',
  }
  return { id: value, src, index, label, question }
}
