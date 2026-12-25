import assert from 'node:assert/strict'
import test from 'node:test'
import {
  DEFAULT_SITE_URL,
  allowIndexing,
  absoluteUrl,
  buildSitemapPaths,
  isIndexablePath,
  sitePath,
} from '../shared/utils/seo.ts'

test('English paths stay at root and Chinese paths use /zh', () => {
  assert.equal(sitePath('en', '/'), '/')
  assert.equal(sitePath('zh', '/'), '/zh')
  assert.equal(sitePath('en', '/categories/boats'), '/categories/boats')
  assert.equal(sitePath('zh', '/categories/boats'), '/zh/categories/boats')
  assert.equal(
    sitePath('zh', '/knowledge/boat-selection-parameters'),
    '/zh/knowledge/boat-selection-parameters',
  )
})

test('canonical URLs use the current Vercel fallback and respect an explicit domain', () => {
  assert.equal(DEFAULT_SITE_URL, 'https://kaupyachtcom.vercel.app')
  assert.equal(
    absoluteUrl('https://kaupyacht.com/', 'en', '/knowledge'),
    'https://kaupyacht.com/knowledge',
  )
  assert.equal(
    absoluteUrl('https://kaupyacht.com', 'zh', '/knowledge'),
    'https://kaupyacht.com/zh/knowledge',
  )
})

test('only reviewed boats and buyer resources appear in both languages', () => {
  const paths = buildSitemapPaths()
  assert.equal(paths.length, 114)
  assert.equal(new Set(paths).size, paths.length)
  for (const path of paths) {
    assert.ok(isIndexablePath(path), path)
    const english = path.replace(/^\/zh(?=\/|$)/, '') || '/'
    assert.ok(paths.includes(english), english)
    assert.ok(paths.includes(sitePath('zh', english)), english)
  }
  assert.equal(paths.filter((p) => p.startsWith('/products/')).length, 17)
  assert.equal(paths.filter((p) => p.startsWith('/knowledge/')).length, 18)
  for (const slug of [
    '/',
    '/products',
    '/products?page=5',
    '/products/ow-s60',
    '/products/haifa-qw620',
    '/products/grandsea-hd-2400',
    '/exhibitions',
    '/news',
    '/news/dame-2026-three-designs',
    '/exhibitions/boot-duesseldorf-2027',
    '/about',
    '/knowledge',
    '/knowledge/dz1600-engine-configurations',
    '/knowledge/boat-show-quote-checklist',
    '/knowledge/port-workboat-selection',
  ])
    assert.ok(isIndexablePath(slug))
})
test('preview, filtered results, missing models, samples and private routes stay out of indexing', () => {
  assert.equal(allowIndexing({ previewOnly: true, siteUrl: DEFAULT_SITE_URL }), false)
  assert.equal(allowIndexing({ previewOnly: 'true', siteUrl: DEFAULT_SITE_URL }), false)
  assert.equal(allowIndexing({ previewOnly: false, siteUrl: '' }), false)
  assert.equal(allowIndexing({ previewOnly: false, siteUrl: 'http://127.0.0.1:4174' }), false)
  assert.equal(allowIndexing({ previewOnly: 'false', siteUrl: DEFAULT_SITE_URL }), true)
  for (const path of [
    '/products/p05',
    '/products/ow-53',
    '/products/ow-x62',
    '/products/haifa-qw720',
    '/products/poseidon-house',
    '/suppliers/poseidon',
    '/products?q=boat',
    '/products?page=6',
    '/products?page=1',
    '/rfq',
    '/shortlist',
    '/privacy',
    '/auth/buyer',
    '/company',
    '/inbox',
    '/supplier',
    '/publish',
    '/my-rfq',
    '/suppliers',
    '/suppliers/haifa',
    '/news/demo-boat-specification-checklist',
    '/knowledge/missing',
  ]) {
    assert.equal(isIndexablePath(path), false, path)
    assert.equal(isIndexablePath('/zh' + path), false, path)
  }
})
