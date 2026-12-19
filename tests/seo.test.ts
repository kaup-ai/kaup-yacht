import assert from 'node:assert/strict'
import test from 'node:test'
import {
  DEFAULT_SITE_URL,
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

test('canonical URLs use the confirmed kaupyacht.com origin', () => {
  assert.equal(DEFAULT_SITE_URL, 'https://kaupyacht.com')
  assert.equal(
    absoluteUrl('https://kaupyacht.com/', 'en', '/knowledge'),
    'https://kaupyacht.com/knowledge',
  )
  assert.equal(
    absoluteUrl('https://kaupyacht.com', 'zh', '/knowledge'),
    'https://kaupyacht.com/zh/knowledge',
  )
})

test('sitemap includes only home, category and knowledge paths in both locales', () => {
  const paths = buildSitemapPaths(['boats', 'equipment'], ['boat-selection-parameters'])
  assert.deepEqual(paths, [
    '/',
    '/categories/boats',
    '/categories/equipment',
    '/knowledge',
    '/knowledge/boat-selection-parameters',
    '/zh',
    '/zh/categories/boats',
    '/zh/categories/equipment',
    '/zh/knowledge',
    '/zh/knowledge/boat-selection-parameters',
  ])
  const defaults = buildSitemapPaths()
  assert.equal(defaults.length, 26)
  assert.equal(
    defaults.some((path) =>
      /\/(products|suppliers|news|exhibitions|auth|rfq|my-rfq|inbox|publish|supplier|company)(\/|$)/.test(
        path,
      ),
    ),
    false,
  )
})

test('indexability policy matches the public discovery routes', () => {
  for (const path of [
    '/',
    '/zh',
    '/categories/boats',
    '/zh/categories/coatings',
    '/knowledge',
    '/zh/knowledge',
    '/knowledge/boat-selection-parameters',
    '/zh/knowledge/coatings-afs-voc-compliance',
  ]) {
    assert.equal(isIndexablePath(path), true, path)
  }
  for (const path of [
    '/products',
    '/products/ow-s60',
    '/suppliers',
    '/suppliers/oceanwalker',
    '/news',
    '/news/demo-boat-specification-checklist',
    '/exhibitions',
    '/exhibitions/demo-coastal-boat-sourcing-week',
    '/rfq',
    '/my-rfq',
    '/inbox',
    '/publish',
    '/supplier',
    '/company',
    '/auth/buyer',
  ]) {
    assert.equal(isIndexablePath(path), false, path)
  }
})
