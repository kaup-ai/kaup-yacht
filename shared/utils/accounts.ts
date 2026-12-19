import type {
  AccountProfile,
  DraftSupplierSnapshot,
  PermissionPolicy,
  SessionUser,
  StorageLike,
} from '../types/catalog.ts'
import { STORAGE_KEYS, assertAccountRecords, assertProfileObject } from './storage.ts'

export function permissions(user: { role?: unknown } | null | undefined): PermissionPolicy {
  const role = user?.role === 'buyer' || user?.role === 'supplier' ? user.role : 'guest'
  return {
    role,
    buy: role !== 'supplier',
    sell: role !== 'buyer',
  }
}

export function validateProfile(
  profile: Record<string, unknown> | AccountProfile,
): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const key of ['company', 'country', 'contact', 'email'] as const) {
    if (!String(profile[key] ?? '').trim()) errors[key] = 'required'
  }
  const email = String(profile.email ?? '')
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'validEmail'
  const website = String(profile.website ?? '')
  if (website) {
    try {
      const url = new URL(website)
      if (!['http:', 'https:'].includes(url.protocol)) errors.website = 'validWebsite'
    } catch {
      errors.website = 'validWebsite'
    }
  }
  return errors
}

export function validateRegistration(profile: Record<string, unknown>): Record<string, string> {
  const role = profile.role
  const errors: Record<string, string> = role === 'supplier' ? validateProfile(profile) : {}
  const requiredFields =
    role === 'supplier'
      ? ['company_en', 'city', 'contact', 'position', 'phone', 'email', 'country', 'password']
      : ['name', 'company', 'email', 'country', 'password']
  for (const key of requiredFields) {
    if (!String(profile[key] ?? '').trim()) errors[key] = 'required'
  }
  const email = String(profile.email ?? '')
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'validEmail'
  if (profile.password !== profile.confirm_password) {
    errors.confirm_password = 'passwordMismatch'
  }
  if (!profile.confirm_password) errors.confirm_password = 'required'
  if (
    role === 'supplier' &&
    (!Array.isArray(profile.main_categories) || profile.main_categories.length === 0)
  ) {
    errors.main_categories = 'required'
  }
  if (!profile.terms) errors.terms = 'agreeRequired'
  if (role === 'supplier' && !profile.supplier_terms) {
    errors.supplier_terms = 'agreeRequired'
  }
  return errors
}

export function readAccounts(
  storage: StorageLike,
  key: string = STORAGE_KEYS.accounts,
): AccountProfile[] {
  const raw = storage.getItem(key)
  if (raw === null) return []
  return assertAccountRecords(JSON.parse(raw))
}

export function readSessionUser(
  storage: StorageLike,
  key: string = STORAGE_KEYS.session,
): SessionUser | null {
  const raw = storage.getItem(key)
  if (raw === null) return null
  return assertProfileObject(JSON.parse(raw)) as SessionUser
}

export function readSupplierProfileRecord(
  storage: StorageLike,
  key: string = STORAGE_KEYS.profile,
): AccountProfile | null {
  const raw = storage.getItem(key)
  if (raw === null) return null
  return assertProfileObject(JSON.parse(raw))
}

export function readSupplierProfile(
  storage: StorageLike,
  keys: { session?: string; accounts?: string; profile?: string } = {},
): AccountProfile {
  const profile = readSupplierProfileRecord(storage, keys.profile || STORAGE_KEYS.profile)
  const user = readSessionUser(storage, keys.session || STORAGE_KEYS.session)
  if (user?.role === 'supplier') {
    const accounts = readAccounts(storage, keys.accounts || STORAGE_KEYS.accounts)
    const account = accounts.find((entry) => entry.id === user.id)
    if (profile && profile.id === user.id) return profile
    return account || {}
  }
  if (user?.role === 'buyer') return {}
  return profile || {}
}

export function resolveProfile(
  active: AccountProfile | null | undefined,
  snapshot: AccountProfile | null | undefined,
): AccountProfile {
  const current = active || {}
  if (!current.company) return snapshot || current
  if (
    snapshot &&
    snapshot.id === current.id &&
    (snapshot.profile_revision || snapshot.created_at || '') ===
      (current.profile_revision || current.created_at || '')
  ) {
    return snapshot
  }
  return current
}

export function writeSupplierProfile(
  storage: StorageLike,
  input: AccountProfile,
  keys: { session?: string; accounts?: string; profile?: string } = {},
): AccountProfile {
  assertProfileObject(input)
  const accountsKey = keys.accounts || STORAGE_KEYS.accounts
  const profileKey = keys.profile || STORAGE_KEYS.profile
  const sessionKey = keys.session || STORAGE_KEYS.session
  readSupplierProfileRecord(storage, profileKey)
  const accounts = readAccounts(storage, accountsKey)
  const user = readSessionUser(storage, sessionKey)
  if (user?.role === 'supplier' && input.id && input.id !== user.id) {
    throw Error('wrong supplier')
  }
  const id =
    user?.role === 'supplier' ? String(user.id || '') : input.id || 'supplier-' + Date.now()
  const {
    password_hash: _passwordHash,
    password: _password,
    confirm_password: _confirmPassword,
    ...publicProfile
  } = input as AccountProfile & Record<string, unknown>
  const profile: AccountProfile = {
    ...publicProfile,
    id,
    verification_status: (input.verification_status ||
      'pending') as AccountProfile['verification_status'],
    profile_revision: Date.now() + '-' + Math.random().toString(36).slice(2),
  }
  const accountIndex = accounts.findIndex(
    (account) => account.id === id && account.role === 'supplier',
  )
  const oldAccounts = storage.getItem(accountsKey)
  try {
    if (accountIndex >= 0) {
      accounts[accountIndex] = {
        ...accounts[accountIndex],
        ...profile,
        role: 'supplier',
      }
      storage.setItem(accountsKey, JSON.stringify(accounts))
    }
    storage.setItem(profileKey, JSON.stringify(profile))
  } catch (error) {
    try {
      if (oldAccounts === null) storage.removeItem(accountsKey)
      else storage.setItem(accountsKey, oldAccounts)
    } catch {
      // Preserve the original write error after best-effort rollback.
    }
    throw error
  }
  return profile
}

export function supplierSnapshotFromProfile(profile: AccountProfile): DraftSupplierSnapshot {
  const { password_hash: _passwordHash, ...safeProfile } = profile
  return {
    id: String(profile.id || ''),
    supplierSlug: String(profile.id || ''),
    name: {
      zh: profile.company || '',
      en: profile.company_en || profile.company || '',
    },
    country: profile.country || '',
    verified: profile.verification_status === 'verified',
    profile: safeProfile,
    products_count: 0,
  }
}

const LEGACY_ROUTE_MAP: Record<string, string> = {
  'index.html': '/',
  'products.html': '/products',
  'company.html': '/company',
  'rfq.html': '/rfq',
  'publish.html': '/publish',
  'supplier.html': '/supplier',
  'buyer-auth.html': '/auth/buyer',
  'supplier-auth.html': '/auth/supplier',
  'my-rfq.html': '/my-rfq',
  'inbox.html': '/inbox',
}

export function safeReturn(value: unknown, fallback = '/'): string {
  if (typeof value !== 'string') return fallback
  const candidate = value.trim()
  if (!candidate || candidate.startsWith('//') || /[:\\#]/.test(candidate)) {
    return fallback
  }
  const legacy = candidate.match(/^([A-Za-z0-9_-]+\.html)(\?[^#]*)?$/)
  if (legacy) {
    const legacyPage = legacy[1]
    if (!legacyPage) return fallback
    const route = LEGACY_ROUTE_MAP[legacyPage]
    return route ? route + (legacy[2] || '') : fallback
  }
  if (!candidate.startsWith('/')) return fallback
  return candidate
}

export async function hashPassword(password: string): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(password),
  )
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}
