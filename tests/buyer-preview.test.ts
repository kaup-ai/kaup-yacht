import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { products } from '../shared/data/products.ts'
import { categories } from '../shared/data/taxonomy.ts'

test('every model link resolves to an unambiguous prefilled draft', () => {
  for (const p of products) {
    const matches = products.filter(
      (other) =>
        other.id === p.slug || other.slug === p.slug || other.slug === p.id || other.id === p.id,
    )
    assert.deepEqual(
      matches.map((m) => m.id),
      [p.id],
    )
    const category = categories.find((c) => c.id === p.category_id)
    assert.ok(
      category?.subcategories.some((sub) => sub.id === p.subcategory_id),
      p.id,
    )
  }
})
test('all catalogue categories have bilingual purchase checks and draft instructions', () => {
  for (const lang of ['en', 'zh']) {
    const messages = JSON.parse(readFileSync('i18n/locales/' + lang + '.json', 'utf8'))
    for (const c of categories) assert.ok(messages['check_' + c.id], c.id)
    for (const key of ['draftNotice', 'draftPreview', 'downloadDraft', 'sampleOnly'])
      assert.ok(messages[key])
  }
})
