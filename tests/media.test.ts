import assert from 'node:assert/strict'
import test from 'node:test'
import { resolvePublicMedia } from '../app/utils/media.ts'

test('legacy media paths resolve to migrated public assets', () => {
  assert.equal(
    resolvePublicMedia('assets/media/yachts/ow-s60-01.webp'),
    '/images/yachts/ow-s60-01.webp',
  )
  assert.equal(resolvePublicMedia('assets/media/p05.webp'), '/images/products/p05.webp')
  assert.equal(
    resolvePublicMedia('assets/media/coatings-detail.webp'),
    '/images/categories/coatings-detail.webp',
  )
  assert.equal(resolvePublicMedia('assets/media/msds-sample.txt'), '/files/msds-sample.txt')
})

test('clean public URLs, data URLs and remote URLs pass through unchanged', () => {
  assert.equal(resolvePublicMedia('/images/products/p09.webp'), '/images/products/p09.webp')
  assert.equal(resolvePublicMedia('data:image/png;base64,abc'), 'data:image/png;base64,abc')
  assert.equal(
    resolvePublicMedia('https://example.com/image.webp'),
    'https://example.com/image.webp',
  )
  assert.equal(resolvePublicMedia(undefined, 'coatings'), '/images/categories/coatings.webp')
})
