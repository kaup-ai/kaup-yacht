import assert from 'node:assert/strict'
import test from 'node:test'
import type { Inquiry, StorageLike } from '../shared/types/catalog.ts'
import { products } from '../shared/data/products.ts'
import {
  LEGACY_STORAGE_KEYS,
  STORAGE_KEYS,
  assertDraftProductRecords,
  assertInquiryRecords,
  migrateLegacyStorage,
  readJsonResult,
  readStoredArray,
  removeStoredValue,
  writeJsonResult,
  writeStoredArray,
} from '../shared/utils/storage.ts'

function makeStorage() {
  const map = new Map<string, string>()
  return {
    storage: {
      getItem: (key: string) => map.get(key) ?? null,
      setItem: (key: string, value: string) => {
        map.set(key, value)
      },
      removeItem: (key: string) => {
        map.delete(key)
      },
    } satisfies StorageLike,
    map,
  }
}

const validInquiry: Inquiry = {
  id: 'rfq-legacy',
  category_id: 'boats',
  subcategory_id: 'yacht',
  buyer: { id: 'buyer-a', company: 'Demo Buyer', country: 'Germany', type: 'buyer' },
  quantity: 2,
  message: 'Demo request',
  attachments: [],
  status: 'submitted',
  created_at: '2026-12-19T00:00:00Z',
}

const draftSource = products.find((entry) => entry.id === 'p09')
assert.ok(draftSource)
const incompleteDraft = { ...draftSource, status: 'draft', compliance: {} }

function seedLegacy(storage: StorageLike) {
  storage.setItem(
    LEGACY_STORAGE_KEYS.session,
    JSON.stringify({ id: 's1', role: 'supplier', company: 'Hailan' }),
  )
  storage.setItem(
    LEGACY_STORAGE_KEYS.accounts,
    JSON.stringify([
      {
        id: 's1',
        role: 'supplier',
        company: 'Hailan',
        country: 'China',
        contact: 'A',
        email: 'a@b.com',
      },
    ]),
  )
  storage.setItem(
    LEGACY_STORAGE_KEYS.profile,
    JSON.stringify({
      id: 's1',
      company: 'Hailan',
      country: 'China',
      contact: 'A',
      email: 'a@b.com',
    }),
  )
  storage.setItem(LEGACY_STORAGE_KEYS.drafts, JSON.stringify([incompleteDraft]))
  storage.setItem(LEGACY_STORAGE_KEYS.inquiries, JSON.stringify([validInquiry]))
  storage.setItem(LEGACY_STORAGE_KEYS.language, 'zh')
}

test('legacy storage migrates once into versioned keys while keeping old keys intact', () => {
  const { storage } = makeStorage()
  seedLegacy(storage)
  const first = migrateLegacyStorage(storage)
  assert.equal(first.ok, true)
  if (!first.ok) return
  assert.deepEqual(first.value.migrated, ['session', 'accounts', 'profile', 'drafts', 'inquiries'])
  assert.deepEqual(
    JSON.parse(storage.getItem(STORAGE_KEYS.session) || 'null'),
    JSON.parse(storage.getItem(LEGACY_STORAGE_KEYS.session) || 'null'),
  )
  assert.deepEqual(
    JSON.parse(storage.getItem(STORAGE_KEYS.accounts) || 'null'),
    JSON.parse(storage.getItem(LEGACY_STORAGE_KEYS.accounts) || 'null'),
  )
  assert.deepEqual(
    JSON.parse(storage.getItem(STORAGE_KEYS.profile) || 'null'),
    JSON.parse(storage.getItem(LEGACY_STORAGE_KEYS.profile) || 'null'),
  )
  assert.equal(JSON.parse(storage.getItem(STORAGE_KEYS.inquiries) || '[]').length, 1)
  assert.ok(storage.getItem(LEGACY_STORAGE_KEYS.inquiries))
  assert.equal(storage.getItem(LEGACY_STORAGE_KEYS.language), 'zh')
  const second = migrateLegacyStorage(storage)
  assert.equal(second.ok, true)
  if (second.ok) assert.deepEqual(second.value.migrated, [])
})

test('corrupt legacy inquiries are not migrated or overwritten', () => {
  const { storage } = makeStorage()
  seedLegacy(storage)
  storage.setItem(LEGACY_STORAGE_KEYS.inquiries, '{bad')
  const result = migrateLegacyStorage(storage)
  assert.deepEqual(result, { ok: false, error: 'invalid' })
  assert.equal(storage.getItem(STORAGE_KEYS.inquiries), null)
  assert.equal(storage.getItem(LEGACY_STORAGE_KEYS.inquiries), '{bad')
})

test('invalid legacy profile data stays intact and is not copied', () => {
  const { storage } = makeStorage()
  seedLegacy(storage)
  storage.setItem(LEGACY_STORAGE_KEYS.profile, JSON.stringify({ company: 42 }))
  const result = migrateLegacyStorage(storage)
  assert.deepEqual(result, { ok: false, error: 'invalid' })
  assert.equal(storage.getItem(STORAGE_KEYS.profile), null)
  assert.equal(storage.getItem(LEGACY_STORAGE_KEYS.profile), JSON.stringify({ company: 42 }))
})

test('storage result helpers surface invalid, unavailable and quota failures', () => {
  const blocked: StorageLike = {
    getItem: () => {
      throw Error('Denied')
    },
    setItem: () => {
      throw Error('Denied')
    },
    removeItem: () => {
      throw Error('Denied')
    },
  }
  assert.deepEqual(readJsonResult(blocked, 'key', null), { ok: false, error: 'unavailable' })
  assert.deepEqual(writeJsonResult(blocked, 'key', []), { ok: false, error: 'unavailable' })
  assert.deepEqual(removeStoredValue(blocked, 'key'), { ok: false, error: 'unavailable' })

  const invalidStorage: StorageLike = {
    getItem: () => '{bad',
    setItem: () => undefined,
    removeItem: () => undefined,
  }
  assert.deepEqual(readJsonResult(invalidStorage, 'key', null), { ok: false, error: 'invalid' })

  const quotaStorage: StorageLike = {
    getItem: () => null,
    setItem: () => {
      const error = new Error('quota')
      error.name = 'QuotaExceededError'
      throw error
    },
    removeItem: () => undefined,
  }
  assert.deepEqual(writeJsonResult(quotaStorage, 'key', []), { ok: false, error: 'quota' })
})

test('blocked browser storage does not crash startup reads', () => {
  const blocked: StorageLike = {
    getItem: () => {
      throw Error('Denied')
    },
    setItem: () => undefined,
    removeItem: () => undefined,
  }
  assert.doesNotThrow(() => readJsonResult(blocked, 'key', []))
})

test('corrupt stored arrays throw and cannot be accidentally overwritten as empty', () => {
  const corrupt: StorageLike = {
    getItem: () => '{bad',
    setItem: () => undefined,
    removeItem: () => undefined,
  }
  assert.throws(() => readStoredArray(corrupt, LEGACY_STORAGE_KEYS.inquiries))
  const quota: StorageLike = {
    getItem: () => '[]',
    setItem: () => {
      throw Error('Quota')
    },
    removeItem: () => undefined,
  }
  assert.throws(() => writeStoredArray(quota, LEGACY_STORAGE_KEYS.inquiries, []))
})

test('inquiry validation accepts missing optional fields and rejects malformed records', () => {
  assert.deepEqual(
    assertInquiryRecords([
      {
        ...validInquiry,
        target_country: undefined,
        expected_delivery: undefined,
      },
    ])[0]?.category_id,
    'boats',
  )
  assert.throws(() => assertInquiryRecords([null]))
  assert.throws(() =>
    assertInquiryRecords([
      {
        ...validInquiry,
        attachments: [null],
      },
    ]),
  )
  assert.throws(() =>
    assertInquiryRecords([
      {
        ...validInquiry,
        reply: { message: 'Reply', attachments: [null] },
      },
    ]),
  )
  assert.throws(() =>
    assertInquiryRecords([
      {
        ...validInquiry,
        status: 'pending',
      },
    ]),
  )
})

test('incomplete drafts remain structurally valid while invalid draft arrays are rejected', () => {
  assert.equal(assertDraftProductRecords([incompleteDraft]).length, 1)
  assert.throws(() => assertDraftProductRecords([null]))
  assert.throws(() => assertDraftProductRecords({}))
})
