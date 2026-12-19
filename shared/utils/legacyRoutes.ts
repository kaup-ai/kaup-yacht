const LEGACY_PAGES: Record<string, string> = {
  '/index.html': '/',
  '/products.html': '/products',
  '/company.html': '/company',
  '/rfq.html': '/rfq',
  '/publish.html': '/publish',
  '/supplier.html': '/supplier',
  '/buyer-auth.html': '/auth/buyer',
  '/supplier-auth.html': '/auth/supplier',
  '/my-rfq.html': '/my-rfq',
  '/inbox.html': '/inbox',
}

export function resolveLegacyRedirect(
  pathname: string,
  search: string | URLSearchParams = '',
): string | null {
  if (!pathname.endsWith('.html')) return null
  const params =
    typeof search === 'string' ? new URLSearchParams(search) : new URLSearchParams(search)
  const lang = params.get('lang')
  params.delete('lang')

  let target: string | undefined
  if (pathname === '/product.html') {
    const id = params.get('id')
    params.delete('id')
    target = id ? '/products/' + encodeURIComponent(id) : '/products'
  } else {
    target = LEGACY_PAGES[pathname]
  }
  if (!target) return null

  if (lang === 'zh') {
    target = '/zh' + (target === '/' ? '' : target)
  }
  const query = params.toString()
  return target + (query ? '?' + query : '')
}
