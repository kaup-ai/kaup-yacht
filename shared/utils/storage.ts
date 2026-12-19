import type {
  AccountProfile,
  Inquiry,
  ProductDraft,
  SessionUser,
  StorageLike,
  StoreError,
  StoreResult,
} from '../types/catalog.ts'

export const LEGACY_STORAGE_KEYS = {
  language: 'marine_lang',
  session: 'current_user',
  accounts: 'accounts',
  profile: 'supplier_profile',
  drafts: 'draft_products',
  inquiries: 'rfq_drafts',
} as const

export const STORAGE_KEYS = {
  session: 'ky_session_v1',
  accounts: 'ky_accounts_v1',
  profile: 'ky_supplier_profile_v1',
  drafts: 'ky_drafts_v1',
  inquiries: 'ky_rfqs_v1',
} as const

export type StorageDomain = keyof typeof STORAGE_KEYS

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isString(value: unknown): value is string {
  return typeof value === 'string'
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isAttachmentList(value: unknown): boolean {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        isRecord(item) &&
        isString(item.name) &&
        isFiniteNumber(item.size) &&
        (item.type === undefined || isString(item.type)),
    )
  )
}

export function assertProfileObject(value: unknown): AccountProfile {
  if (!isRecord(value)) throw Error('invalid profile')
  const stringFields = [
    'id',
    'role',
    'company',
    'company_en',
    'country',
    'contact',
    'city',
    'email',
    'phone',
    'website',
    'business_type',
    'verification_status',
    'name',
    'position',
    'founded',
    'employees',
    'password_hash',
    'profile_revision',
    'created_at',
  ]
  for (const key of stringFields) {
    if (value[key] !== undefined && !isString(value[key])) throw Error('invalid profile field')
  }
  for (const key of ['main_categories', 'photos']) {
    const list = value[key]
    if (list !== undefined && (!Array.isArray(list) || list.some((item) => !isString(item)))) {
      throw Error('invalid profile list')
    }
  }
  if (value.intro !== undefined) {
    if (!isRecord(value.intro)) throw Error('invalid introduction')
    for (const key of ['zh', 'en']) {
      if (value.intro[key] !== undefined && !isString(value.intro[key])) {
        throw Error('invalid introduction')
      }
    }
  }
  if (value.certifications !== undefined) {
    if (
      !Array.isArray(value.certifications) ||
      value.certifications.some(
        (item) =>
          !isRecord(item) ||
          !isString(item.type) ||
          !isString(item.number) ||
          (item.image !== undefined && !isString(item.image)),
      )
    ) {
      throw Error('invalid certificates')
    }
  }
  return value as AccountProfile
}

export function assertAccountRecords(value: unknown): AccountProfile[] {
  if (!Array.isArray(value)) throw Error('invalid accounts')
  for (const account of value) {
    if (
      !isRecord(account) ||
      !isString(account.id) ||
      !['buyer', 'supplier'].includes(String(account.role))
    ) {
      throw Error('invalid accounts')
    }
    assertProfileObject(account)
  }
  return value as AccountProfile[]
}

export function assertSessionUser(value: unknown): SessionUser {
  return assertProfileObject(value) as SessionUser
}

export function assertInquiryRecords(value: unknown): Inquiry[] {
  if (!Array.isArray(value)) throw Error('invalid inquiry records')
  for (const item of value) {
    if (!isRecord(item)) throw Error('invalid inquiry records')
    if (
      !isString(item.id) ||
      !isRecord(item.buyer) ||
      !isString(item.buyer.company) ||
      !isString(item.buyer.country) ||
      !isString(item.message)
    ) {
      throw Error('invalid inquiry records')
    }
    if (item.target_country !== undefined && !isString(item.target_country)) {
      throw Error('invalid inquiry records')
    }
    if (!isFiniteNumber(item.quantity) || item.quantity <= 0) {
      throw Error('invalid inquiry records')
    }
    if (!isString(item.created_at) || !Number.isFinite(Date.parse(item.created_at))) {
      throw Error('invalid inquiry records')
    }
    if (!['submitted', 'viewed', 'replied'].includes(String(item.status))) {
      throw Error('invalid inquiry records')
    }
    if (!isAttachmentList(item.attachments)) throw Error('invalid inquiry records')
    if (item.reply !== undefined && item.reply !== null) {
      if (
        !isRecord(item.reply) ||
        !isString(item.reply.message) ||
        !isAttachmentList(item.reply.attachments)
      ) {
        throw Error('invalid inquiry records')
      }
    }
  }
  return value as Inquiry[]
}

export function assertDraftProductRecords(value: unknown): ProductDraft[] {
  if (!Array.isArray(value)) throw Error('invalid product records')
  for (const item of value) {
    if (!isRecord(item) || !isString(item.id)) throw Error('invalid product records')
    const i18n = item.i18n
    if (
      !isRecord(i18n) ||
      !isRecord(i18n.zh) ||
      !isRecord(i18n.en) ||
      !isString(i18n.zh.title) ||
      !isString(i18n.en.title)
    ) {
      throw Error('invalid product records')
    }
    if (!['boats', 'equipment', 'coatings', 'services'].includes(String(item.category_id))) {
      throw Error('invalid product records')
    }
    if (!isRecord(item.trade) || !Array.isArray(item.trade.incoterms)) {
      throw Error('invalid product records')
    }
    if (!isRecord(item.supplier) || item.supplier.name === undefined) {
      throw Error('invalid product records')
    }
    if (!Array.isArray(item.media) || item.media.some((entry) => !isString(entry))) {
      throw Error('invalid product records')
    }
    if (
      !Array.isArray(item.certifications) ||
      item.certifications.some(
        (cert) => !isRecord(cert) || !isString(cert.type) || !isString(cert.number),
      )
    ) {
      throw Error('invalid product records')
    }
  }
  return value as ProductDraft[]
}

export function readStoredArray(storage: StorageLike, key: string): unknown[] {
  const value: unknown = JSON.parse(storage.getItem(key) || '[]')
  if (!Array.isArray(value)) throw Error('invalid storage')
  if (key === LEGACY_STORAGE_KEYS.inquiries || key === STORAGE_KEYS.inquiries) {
    return assertInquiryRecords(value)
  }
  if (key === LEGACY_STORAGE_KEYS.drafts || key === STORAGE_KEYS.drafts) {
    return assertDraftProductRecords(value)
  }
  return value
}

export function writeStoredArray(storage: StorageLike, key: string, value: unknown[]): true {
  storage.setItem(key, JSON.stringify(value))
  return true
}

export function classifyStorageError(error: unknown): StoreError {
  if (error instanceof SyntaxError) return 'invalid'
  if (error instanceof Error && error.message.toLowerCase().startsWith('invalid')) {
    return 'invalid'
  }
  if (isRecord(error)) {
    const name = typeof error.name === 'string' ? error.name : ''
    const code = typeof error.code === 'number' ? error.code : -1
    const message = typeof error.message === 'string' ? error.message : ''
    if (
      name === 'QuotaExceededError' ||
      name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
      code === 22 ||
      /quota/i.test(message)
    ) {
      return 'quota'
    }
  }
  return 'unavailable'
}

export function readJsonResult<T>(
  storage: StorageLike,
  key: string,
  fallback: T,
  validate?: (value: unknown) => T,
): StoreResult<T> {
  try {
    const raw = storage.getItem(key)
    if (raw === null) return { ok: true, value: fallback }
    let parsed: unknown
    try {
      parsed = JSON.parse(raw)
    } catch {
      return { ok: false, error: 'invalid' }
    }
    try {
      return { ok: true, value: validate ? validate(parsed) : (parsed as T) }
    } catch {
      return { ok: false, error: 'invalid' }
    }
  } catch (error) {
    return { ok: false, error: classifyStorageError(error) }
  }
}

export function writeJsonResult<T>(storage: StorageLike, key: string, value: T): StoreResult<T> {
  try {
    storage.setItem(key, JSON.stringify(value))
    return { ok: true, value }
  } catch (error) {
    return { ok: false, error: classifyStorageError(error) }
  }
}

export function removeStoredValue(storage: StorageLike, key: string): StoreResult<null> {
  try {
    storage.removeItem(key)
    return { ok: true, value: null }
  } catch (error) {
    return { ok: false, error: classifyStorageError(error) }
  }
}

type LegacyValidator = (value: unknown) => unknown

export interface MigrationResult {
  migrated: StorageDomain[]
}

export function migrateLegacyStorage(storage: StorageLike): StoreResult<MigrationResult> {
  const mappings: Array<[StorageDomain, string, string, LegacyValidator]> = [
    ['session', LEGACY_STORAGE_KEYS.session, STORAGE_KEYS.session, assertSessionUser],
    ['accounts', LEGACY_STORAGE_KEYS.accounts, STORAGE_KEYS.accounts, assertAccountRecords],
    ['profile', LEGACY_STORAGE_KEYS.profile, STORAGE_KEYS.profile, assertProfileObject],
    ['drafts', LEGACY_STORAGE_KEYS.drafts, STORAGE_KEYS.drafts, assertDraftProductRecords],
    ['inquiries', LEGACY_STORAGE_KEYS.inquiries, STORAGE_KEYS.inquiries, assertInquiryRecords],
  ]
  const migrated: StorageDomain[] = []
  try {
    for (const [domain, legacyKey, newKey, validate] of mappings) {
      if (storage.getItem(newKey) !== null) continue
      const legacyRaw = storage.getItem(legacyKey)
      if (legacyRaw === null) continue
      let parsed: unknown
      try {
        parsed = JSON.parse(legacyRaw)
      } catch {
        return { ok: false, error: 'invalid' }
      }
      try {
        validate(parsed)
      } catch {
        return { ok: false, error: 'invalid' }
      }
      try {
        storage.setItem(newKey, JSON.stringify(parsed))
      } catch (error) {
        return { ok: false, error: classifyStorageError(error) }
      }
      migrated.push(domain)
    }
    return { ok: true, value: { migrated } }
  } catch (error) {
    return { ok: false, error: classifyStorageError(error) }
  }
}
