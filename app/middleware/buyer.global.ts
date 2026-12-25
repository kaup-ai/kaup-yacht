import { retiredSamples } from '#shared/data/inventory'
import { categories } from '#shared/data/taxonomy'
export default defineNuxtRouteMiddleware((to) => {
  const path = to.path.replace(/^\/zh(?=\/|$)/, '')
  const go = (where: string) =>
    navigateTo((path === to.path ? '' : '/zh') + where, { replace: true, redirectCode: 302 })
  const id = path.startsWith('/products/')
    ? path.split('/')[2]
    : path === '/rfq'
      ? to.query.product
      : undefined
  const sample = retiredSamples.find((p) => p.slug === id || p.id === id)
  if (sample)
    return go(
      path === '/rfq' ? '/rfq?category=' + sample.category_id : '/categories/' + sample.category_id,
    )
  if (
    path === '/products' &&
    categories.some((c) => c.id !== 'boats' && c.id === to.query.category)
  )
    return go('/categories/' + to.query.category)
  if ((path === '/rfq' || path === '/products') && ('supplier' in to.query || 'yard' in to.query)) {
    const query = { ...to.query }
    delete query.supplier
    delete query.yard
    return navigateTo({ path: to.path, query, hash: to.hash }, { replace: true, redirectCode: 301 })
  }
  if (/^\/(?:zh\/)?(?:auth|publish|company|inbox|my-rfq|supplier)(?:\/|$)/.test(to.path)) {
    return navigateTo(to.path.startsWith('/zh/') ? '/zh' : '/', { replace: true })
  }
})
