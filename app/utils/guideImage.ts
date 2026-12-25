import { reading } from '../../shared/data/reader.ts'
export function guideImage(slug: string) {
  return reading[slug]?.cover || '/images/categories/boats.webp'
}
