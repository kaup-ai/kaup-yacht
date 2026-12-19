import assert from 'node:assert/strict'
import test from 'node:test'
import type { StorageLike } from '../shared/types/catalog.ts'
import { products } from '../shared/data/products.ts'
import {
  hashPassword,
  permissions,
  readAccounts,
  readSessionUser,
  readSupplierProfile,
  resolveProfile,
  safeReturn,
  supplierSnapshotFromProfile,
  validateProfile,
  validateRegistration,
  writeSupplierProfile,
} from '../shared/utils/accounts.ts'
import { STORAGE_KEYS } from '../shared/utils/storage.ts'
import { mergeProductsWithSupplierProfiles } from '../shared/utils/workspace.ts'

function makeStorage(): StorageLike {
  const map = new Map<string, string>()
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value)
    },
    removeItem: (key) => {
      map.delete(key)
    },
  }
}

test('supplier fields are required and email/website are validated', () => {
  assert.deepEqual(Object.keys(validateProfile({})).sort(), [
    'company',
    'contact',
    'country',
    'email',
  ])
  assert.equal(
    validateProfile({ company: 'A', contact: 'B', country: 'China', email: 'bad' }).email,
    'validEmail',
  )
  assert.equal(
    validateProfile({
      company: 'A',
      contact: 'B',
      country: 'China',
      email: 'a@b.com',
      website: 'ftp://example.com',
    }).website,
    'validWebsite',
  )
  assert.deepEqual(
    validateProfile({
      company: 'A',
      contact: 'B',
      country: 'China',
      email: 'a@b.com',
      website: 'https://example.com',
    }),
    {},
  )
})

test('draft profile does not overwrite reusable profile', () => {
  const storage = makeStorage()
  const old = {
    id: 's1',
    company: 'Old',
    contact: 'A',
    country: 'China',
    email: 'a@b.com',
  }
  writeSupplierProfile(storage, old)
  assert.equal(readSupplierProfile(storage).company, 'Old')
})

test('profile submission binds supplier and synchronizes account', () => {
  const storage = makeStorage()
  storage.setItem(
    STORAGE_KEYS.accounts,
    JSON.stringify([{ id: 's1', role: 'supplier', company: 'Old' }]),
  )
  storage.setItem(STORAGE_KEYS.session, JSON.stringify({ id: 's1', role: 'supplier' }))
  const profile = writeSupplierProfile(storage, {
    company: 'New',
    country: 'Germany',
    contact: 'A',
    email: 'a@b.com',
  })
  assert.equal(profile.id, 's1')
  assert.equal(readAccounts(storage)[0]?.company, 'New')
  assert.equal(profile.country, 'Germany')
  assert.equal(supplierSnapshotFromProfile(profile).country, 'Germany')
})

test('current supplier never receives another company reusable profile', () => {
  const storage = makeStorage()
  storage.setItem(STORAGE_KEYS.profile, JSON.stringify({ id: 'other', company: 'Other' }))
  storage.setItem(
    STORAGE_KEYS.accounts,
    JSON.stringify([
      {
        id: 'mine',
        role: 'supplier',
        company: 'Mine',
        country: 'China',
        contact: 'M',
        email: 'm@b.com',
      },
    ]),
  )
  storage.setItem(STORAGE_KEYS.session, JSON.stringify({ id: 'mine', role: 'supplier' }))
  assert.equal(readSupplierProfile(storage).company, 'Mine')
})

test('malformed profiles cannot be silently overwritten', () => {
  const storage = makeStorage()
  storage.setItem(STORAGE_KEYS.profile, '{bad')
  assert.throws(() => writeSupplierProfile(storage, { company: 'A' }))
  assert.equal(storage.getItem(STORAGE_KEYS.profile), '{bad')
})

test('registration validates terms, supplier categories and password confirmation', () => {
  const errors = validateRegistration({
    role: 'supplier',
    company: 'A',
    country: 'China',
    contact: 'A',
    email: 'a@b.com',
    password: 'demo1234',
    confirm_password: 'wrong',
    main_categories: [],
    terms: false,
  })
  assert.equal(errors.confirm_password, 'passwordMismatch')
  assert.equal(errors.main_categories, 'required')
  assert.equal(errors.terms, 'agreeRequired')
  assert.equal(errors.supplier_terms, 'agreeRequired')
})

test('buyer registration requires identity, company, country, password and terms', () => {
  const errors = validateRegistration({
    role: 'buyer',
    name: 'Alex',
    company: 'Bluewater',
    email: 'buyer@example.com',
    country: 'Germany',
    password: 'Demo123!',
    confirm_password: 'Demo123!',
  })
  assert.equal(errors.terms, 'agreeRequired')
  assert.deepEqual(Object.keys(errors), ['terms'])
})

test('safe return only accepts local paths and maps legacy html pages', () => {
  assert.equal(safeReturn('https://evil.test'), '/')
  assert.equal(safeReturn('//evil.test'), '/')
  assert.equal(safeReturn('rfq.html?product=p01'), '/rfq?product=p01')
  assert.equal(safeReturn('foo.html?next=https://x'), '/')
  assert.equal(safeReturn('/products/ow-s60?view=gallery'), '/products/ow-s60?view=gallery')
  assert.equal(safeReturn('/zh/my-rfq?status=replied'), '/zh/my-rfq?status=replied')
  assert.equal(safeReturn('/\\evil'), '/')
})

test('profile write failure rolls back linked account', () => {
  const storage = makeStorage()
  storage.setItem(
    STORAGE_KEYS.accounts,
    JSON.stringify([{ id: 's1', role: 'supplier', company: 'Old' }]),
  )
  storage.setItem(STORAGE_KEYS.session, JSON.stringify({ id: 's1', role: 'supplier' }))
  storage.setItem(STORAGE_KEYS.profile, JSON.stringify({ id: 's1', company: 'Old' }))
  const originalSet = storage.setItem
  storage.setItem = (key, value) => {
    if (key === STORAGE_KEYS.profile) throw Error('quota')
    originalSet(key, value)
  }
  assert.throws(() => writeSupplierProfile(storage, { company: 'New' }))
  assert.equal(readAccounts(storage)[0]?.company, 'Old')
})

test('supplier cannot write another supplier profile', () => {
  const storage = makeStorage()
  storage.setItem(STORAGE_KEYS.session, JSON.stringify({ id: 'b', role: 'supplier' }))
  storage.setItem(
    STORAGE_KEYS.accounts,
    JSON.stringify([{ id: 'b', role: 'supplier', company: 'Beta' }]),
  )
  assert.throws(() => writeSupplierProfile(storage, { id: 'a', company: 'Alpha' }))
  assert.equal(readAccounts(storage)[0]?.company, 'Beta')
})

test('parseable invalid profile types are rejected before rendering', () => {
  for (const profile of [
    { company: 42 },
    { company: 'A', main_categories: 'boats' },
    { company: 'A', photos: [null] },
    { company: 'A', intro: { zh: 2 } },
  ]) {
    const storage = makeStorage()
    storage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile))
    assert.throws(() => readSupplierProfile(storage))
  }
})

test('editing company never deletes the account password hash', () => {
  const storage = makeStorage()
  storage.setItem(
    STORAGE_KEYS.accounts,
    JSON.stringify([
      {
        id: 's1',
        role: 'supplier',
        company: 'Old',
        password_hash: 'credential',
      },
    ]),
  )
  storage.setItem(STORAGE_KEYS.session, JSON.stringify({ id: 's1', role: 'supplier' }))
  writeSupplierProfile(storage, { id: 's1', company: 'New', password_hash: undefined })
  const accounts = readAccounts(storage)
  assert.equal(accounts[0]?.password_hash, 'credential')
  assert.equal(Object.hasOwn(readSupplierProfile(storage), 'password_hash'), false)
})

test('draft profile edits restore unless the reusable company profile was updated', () => {
  const active = { id: 's1', company: 'Alpha', profile_revision: '1' }
  const draft = { ...active, company: 'Draft edit' }
  assert.equal(resolveProfile(active, draft).company, 'Draft edit')
  assert.equal(
    resolveProfile({ ...active, company: 'Beta', profile_revision: '2' }, draft).company,
    'Beta',
  )
  assert.equal(resolveProfile({}, draft).company, 'Draft edit')
})

test('role policy gives buyers procurement and suppliers selling actions', () => {
  assert.deepEqual(permissions({ role: 'buyer' }), { role: 'buyer', buy: true, sell: false })
  assert.deepEqual(permissions({ role: 'supplier' }), {
    role: 'supplier',
    buy: false,
    sell: true,
  })
  assert.deepEqual(permissions(null), { role: 'guest', buy: true, sell: true })
  assert.deepEqual(permissions({ role: 'unknown' }), { role: 'guest', buy: true, sell: true })
})

test('password hashing returns a deterministic SHA-256 hex digest', async () => {
  const first = await hashPassword('Demo123!')
  const second = await hashPassword('Demo123!')
  const other = await hashPassword('Different123!')
  assert.match(first, /^[a-f0-9]{64}$/)
  assert.equal(first, second)
  assert.notEqual(first, other)
})

test('session reader returns null when absent and validates stored profiles', () => {
  const storage = makeStorage()
  assert.equal(readSessionUser(storage), null)
  storage.setItem(
    STORAGE_KEYS.session,
    JSON.stringify({ id: 'buyer-1', role: 'buyer', name: 'Alex' }),
  )
  assert.equal(readSessionUser(storage)?.role, 'buyer')
})

test('live verified supplier profile can refresh product supplier snapshots', () => {
  const p05 = products.find((entry) => entry.id === 'p05')
  const p06 = products.find((entry) => entry.id === 'p06')
  assert.ok(p05 && p06)
  const accounts = [
    {
      id: 's1',
      role: 'supplier' as const,
      company: 'Updated Marine Co.',
      company_en: 'Updated Marine Co.',
      country: 'Germany',
      contact: 'A',
      email: 'a@b.com',
      verification_status: 'verified' as const,
    },
  ]
  const merged = mergeProductsWithSupplierProfiles([p05, p06], accounts)
  assert.equal(merged[0]?.supplier.name.en, 'Updated Marine Co.')
  assert.equal(merged[0]?.supplier.verified, true)
  assert.equal(merged[0]?.supplier.products_count, 1)
  assert.equal(merged[1]?.supplier.name.en, p06.supplier.name.en)
})
