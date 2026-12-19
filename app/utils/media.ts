export function resolvePublicMedia(src: string | undefined, fallbackCategory = 'boats'): string {
  if (!src) return '/images/categories/' + fallbackCategory + '.webp'
  if (
    src.startsWith('data:') ||
    src.startsWith('/') ||
    src.startsWith('http://') ||
    src.startsWith('https://')
  ) {
    return src
  }
  if (src.startsWith('assets/media/yachts/')) {
    return '/images/yachts/' + src.slice('assets/media/yachts/'.length)
  }
  if (src === 'assets/media/msds-sample.txt') return '/files/msds-sample.txt'
  if (src.startsWith('assets/media/')) {
    const name = src.slice('assets/media/'.length)
    if (/^p\d+\.webp$/.test(name)) return '/images/products/' + name
    if (name.endsWith('.webp')) return '/images/categories/' + name
    return '/files/' + name
  }
  return src
}
