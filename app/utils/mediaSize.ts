import sizes from './media-dimensions'
import variants from './media-variants'

export function mediaSize(
  src: string,
  slot = '(max-width: 680px) 94vw, (max-width: 1024px) 46vw, 420px',
): { width?: number; height?: number; srcset?: string; sizes?: string } {
  if (src === '/images/editorial/cargo-volume.svg') return { width: 1200, height: 720 }
  const pair = (sizes as Record<string, number[]>)[src]
  if (!pair) return {}
  const dimensions = { width: pair[0], height: pair[1] }
  const variant = (variants as Record<string, Array<number | string>>)[src]
  if (!variant) return dimensions
  const [hash, ...widths] = variant
  const paths = widths.map((w) => '/responsive/' + hash + '-' + w + '.webp ' + w + 'w')
  return { ...dimensions, srcset: paths.concat(src + ' ' + pair[0] + 'w').join(', '), sizes: slot }
}
