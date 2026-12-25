import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { comparisonRows } from '../shared/utils/comparison.ts'
import { fleet } from '../shared/utils/fleet.ts'

function flatten(value: unknown, prefix = ''): string[] {
  if (!value || typeof value !== 'object') return [prefix]
  return Object.entries(value as Record<string, unknown>)
    .flatMap(([key, child]) => flatten(child, prefix ? prefix + '.' + key : key))
    .sort()
}

const en = JSON.parse(readFileSync('i18n/locales/en.json', 'utf8'))
const zh = JSON.parse(readFileSync('i18n/locales/zh.json', 'utf8'))

test('English and Chinese locale keys are identical and non-empty', () => {
  assert.deepEqual(flatten(en), flatten(zh))
  assert.ok(flatten(en).length >= 473)
  for (const [key, value] of Object.entries(en)) {
    assert.ok(typeof value === 'string' && value.trim().length > 0, 'en:' + key)
  }
  for (const [key, value] of Object.entries(zh)) {
    assert.ok(typeof value === 'string' && value.trim().length > 0, 'zh:' + key)
  }
})

test('locale files retain brand keys and new information architecture labels', () => {
  assert.equal(en.brand, 'KAUP YACHT')
  assert.equal(zh.brand, 'KAUP YACHT')
  assert.equal(en.brandCn, '御海行')
  assert.equal(zh.brandCn, '御海行')
  for (const key of [
    'siteNavSuppliers',
    'siteNavKnowledge',
    'homeApplicationsTitle',
    'categorySelectionNotes',
    'supplierDirectoryTitle',
    'knowledgePageTitle',
    'newsPageTitle',
    'exhibitionsPageTitle',
    'footerNotice',
  ]) {
    assert.ok(key in en, key)
    assert.ok(key in zh, key)
  }
})

test('every displayed comparison row has a buyer-facing heading in both languages', () => {
  for (const [language, labels] of [
    ['en', en],
    ['zh', zh],
  ] as const) {
    for (const unit of ['m', 'ft'] as const) {
      const rows = comparisonRows(fleet, language, unit)
      assert.ok(rows.some(({ key }) => key === 'compareDraft'))
      for (const { key } of rows) {
        assert.ok(labels[key] && labels[key] !== key, language + ': ' + key)
      }
    }
  }
})
