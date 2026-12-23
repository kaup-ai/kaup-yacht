import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import test from 'node:test'
import { categories } from '../shared/data/taxonomy.ts'
import { products } from '../shared/data/products.ts'
import { suppliers } from '../shared/data/suppliers.ts'
import { applications, exhibitions, news } from '../shared/data/editorial.ts'

function listFiles(dir: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true })
  return entries.flatMap((entry) => {
    const fullPath = dir + '/' + entry.name
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath]
  })
}

test('all 241 runtime WebP assets are under public/images', () => {
  const webpFiles = listFiles('public/images').filter((file) => file.endsWith('.webp'))
  assert.ok(!webpFiles.some((file) => /gospel/i.test(file)))
  assert.equal(webpFiles.length, 241)
})

test('every referenced product, category, supplier and editorial image exists under public', () => {
  const referenced = new Set<string>()
  for (const product of products) {
    for (const media of product.media) referenced.add(media)
  }
  for (const category of categories) {
    referenced.add(category.image)
    referenced.add(category.detailImage)
  }
  for (const supplier of suppliers) referenced.add(supplier.image)
  for (const entry of [...news, ...exhibitions]) referenced.add(entry.image)
  for (const application of applications) referenced.add(application.image)
  referenced.add('/favicon.svg')
  referenced.add('/og-kaup-yacht.webp')
  referenced.add('/files/msds-sample.txt')
  for (const imagePath of referenced) {
    assert.ok(existsSync('public' + imagePath), imagePath)
  }
})

test('migrated product media uses clean public paths and preserves brochure galleries', () => {
  for (const product of products) {
    for (const media of product.media) {
      assert.ok(media.startsWith('/images/'), product.id + ': ' + media)
      assert.ok(!media.startsWith('assets/'), product.id)
    }
    if (product.category_id === 'boats') {
      assert.ok(
        product.media.every((media) => media.startsWith('/images/yachts/')),
        product.id,
      )
    }
  }
  const coating = products.find((product) => product.id === 'p09')
  assert.ok(coating)
  assert.equal(coating.compliance.msds, '/files/msds-sample.txt')
})
