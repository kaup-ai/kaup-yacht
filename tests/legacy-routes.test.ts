import assert from 'node:assert/strict'
import test from 'node:test'
import { resolveLegacyRedirect } from '../shared/utils/legacyRoutes.ts'

test('legacy html routes redirect to clean routes and preserve queries', () => {
  assert.equal(resolveLegacyRedirect('/index.html'), '/')
  assert.equal(
    resolveLegacyRedirect('/products.html', '?category=boats&sort=price&lang=zh'),
    '/zh/products?category=boats&sort=price',
  )
  assert.equal(
    resolveLegacyRedirect('/product.html', '?id=ow-s60&lang=zh&view=gallery'),
    '/zh/products/ow-s60?view=gallery',
  )
  assert.equal(resolveLegacyRedirect('/product.html', '?lang=en'), '/products')
  assert.equal(
    resolveLegacyRedirect('/buyer-auth.html', '?return=rfq.html%3Fproduct%3Dow-s60&tab=login'),
    '/auth/buyer?return=rfq.html%3Fproduct%3Dow-s60&tab=login',
  )
  assert.equal(resolveLegacyRedirect('/index.html', '?lang=zh'), '/zh')
  assert.equal(resolveLegacyRedirect('/inbox.html', '?lang=zh'), '/zh/inbox')
})

test('legacy redirect resolver ignores non-html and unknown paths', () => {
  assert.equal(resolveLegacyRedirect('/products'), null)
  assert.equal(resolveLegacyRedirect('/knowledge'), null)
  assert.equal(resolveLegacyRedirect('/unknown.html'), null)
  assert.equal(resolveLegacyRedirect('/zh/products.html'), null)
})
