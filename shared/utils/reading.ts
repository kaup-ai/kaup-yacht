import { knowledgeTopics } from '../data/knowledge.ts'
import { reading } from '../data/reader.ts'
import { roleOf } from './fleet.ts'
import type { Boat } from '../types/catalog.ts'

const byUse: Record<string, number[]> = {
  motorboat: [13, 3, 7],
  yacht: [8, 14, 6],
  passenger: [12, 7, 6],
  workboat: [9, 10, 6],
  houseboat: [7, 2, 6],
  sportfishing: [11, 3, 2],
  patrol: [9, 2, 6],
  fishing: [1, 15, 3],
}
export function forBoat(p: Boat) {
  const lead =
    p.id === 'xigang-115'
      ? [14]
      : p.id.includes('dz')
        ? [15]
        : p.id.startsWith('grandsea-hd-p')
          ? [16]
          : p.id === 'grandsea-al-1800w' || p.id === 'poseidon-landing-craft'
            ? [10]
            : []
  const featured = knowledgeTopics
    .filter((k) => reading[k.slug]?.ids.includes(p.id) && k.order !== 7)
    .map((k) => k.order)
  const ranked = [...new Set([...lead, ...featured, ...(byUse[roleOf(p)] || []), 2, 6, 7])]
  return ranked
    .map((order) => knowledgeTopics.find((k) => k.order === order))
    .filter((k) => !!k)
    .slice(0, 3)
}
