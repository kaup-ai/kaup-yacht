import type {
  AccountProfile,
  PermissionPolicy,
  SessionUser,
  StoreError,
  StorageLike,
} from '#shared/types/catalog'
import {
  hashPassword,
  permissions as permissionPolicy,
  readAccounts,
  validateRegistration,
  writeSupplierProfile,
} from '#shared/utils/accounts'
import {
  STORAGE_KEYS,
  assertAccountRecords,
  assertProfileObject,
  classifyStorageError,
} from '#shared/utils/storage'
import {
  clientStorage,
  migrateBrowserStorage,
  readBrowserStore,
  removeBrowserStore,
} from './useBrowserStore'

const stateKey = 'ky-session'
const accountsKey = 'ky-accounts'
const profileKey = 'ky-supplier-profile'
const identityKeys = [STORAGE_KEYS.accounts, STORAGE_KEYS.session, STORAGE_KEYS.profile]

type AuthError = 'storage' | 'invalid' | 'duplicate' | 'validation'

interface AuthResult {
  ok: boolean
  error?: AuthError
  fields?: Record<string, string>
}

function snapshotStorage(storage: StorageLike, keys: string[]) {
  const snapshot: Record<string, string | null> = {}
  for (const key of keys) snapshot[key] = storage.getItem(key)
  return snapshot
}

function restoreStorage(storage: StorageLike, snapshot: Record<string, string | null>) {
  for (const [key, value] of Object.entries(snapshot)) {
    try {
      if (value === null) storage.removeItem(key)
      else storage.setItem(key, value)
    } catch {
      // Best-effort rollback; the original failure is reported to the caller.
    }
  }
}

function demoAccount(role: 'buyer' | 'supplier', passwordHash: string): AccountProfile {
  return {
    id: 'demo-' + role,
    role,
    email: role + '@kaupyacht.demo',
    name: role === 'buyer' ? 'Alex Morgan' : '王海',
    company: role === 'buyer' ? 'Bluewater Procurement' : '海岚船艇制造有限公司',
    company_en: role === 'buyer' ? 'Bluewater Procurement' : 'Hailan Boat Manufacturing',
    country: role === 'buyer' ? 'Germany' : 'China',
    city: 'Shanghai',
    contact: '王海',
    position: 'Sales Manager',
    phone: '+86 13800000000',
    business_type: 'manufacturer',
    main_categories: ['boats', 'equipment'],
    password_hash: passwordHash,
    verification_status: role === 'supplier' ? 'pending' : undefined,
    certifications: [],
    photos: [],
    created_at: new Date().toISOString(),
  }
}

export function useDemoSession() {
  const session = useState<SessionUser | null>(stateKey, () => null)
  const accounts = useState<AccountProfile[]>(accountsKey, () => [])
  const supplierProfile = useState<AccountProfile | null>(profileKey, () => null)
  const error = ref<StoreError | null>(null)
  const ready = ref(false)
  let listenerAttached = false

  function loadStored() {
    const migration = migrateBrowserStorage()
    if (!migration.ok && migration.error !== 'unavailable') {
      error.value = migration.error
    }

    const sessionResult = readBrowserStore<SessionUser | null>(
      STORAGE_KEYS.session,
      null,
      (value) => (value === null ? null : (assertProfileObject(value) as SessionUser)),
    )
    const accountsResult = readBrowserStore<AccountProfile[]>(STORAGE_KEYS.accounts, [], (value) =>
      assertAccountRecords(value),
    )
    const profileResult = readBrowserStore<AccountProfile | null>(
      STORAGE_KEYS.profile,
      null,
      (value) => (value === null ? null : assertProfileObject(value)),
    )

    if (sessionResult.ok) session.value = sessionResult.value
    if (accountsResult.ok) accounts.value = accountsResult.value
    if (profileResult.ok) {
      if (
        sessionResult.ok &&
        sessionResult.value?.role === 'supplier' &&
        profileResult.value?.id !== sessionResult.value.id
      ) {
        supplierProfile.value = accountsResult.ok
          ? (accountsResult.value.find((entry) => entry.id === sessionResult.value?.id) ?? null)
          : null
      } else {
        supplierProfile.value = profileResult.value
      }
    }

    const firstError = [sessionResult, accountsResult, profileResult].find((result) => !result.ok)
    if (firstError && !firstError.ok) error.value = firstError.error
    else if (migration.ok || migration.error === 'unavailable') error.value = null
    ready.value = true
  }

  function commitIdentity(
    role: 'buyer' | 'supplier',
    account: AccountProfile,
    nextAccounts: AccountProfile[],
    writeAccounts: boolean,
  ): boolean {
    const storage = clientStorage()
    if (!storage) {
      error.value = 'unavailable'
      return false
    }
    const persistedSession: SessionUser = {
      id: String(account.id || ''),
      role,
      name: String(account.name || account.company || ''),
      company: String(account.company || ''),
    }
    const { password_hash: _passwordHash, ...profile } = account
    const snapshot = snapshotStorage(storage, identityKeys)
    try {
      if (writeAccounts) {
        storage.setItem(STORAGE_KEYS.accounts, JSON.stringify(nextAccounts))
      }
      storage.setItem(STORAGE_KEYS.session, JSON.stringify(persistedSession))
      if (role === 'supplier') {
        storage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile))
      } else {
        storage.removeItem(STORAGE_KEYS.profile)
      }
    } catch (cause) {
      restoreStorage(storage, snapshot)
      error.value = classifyStorageError(cause)
      return false
    }
    accounts.value = nextAccounts
    session.value = persistedSession
    supplierProfile.value = role === 'supplier' ? profile : null
    error.value = null
    ready.value = true
    return true
  }

  async function login(
    role: 'buyer' | 'supplier',
    identifier: string,
    password: string,
  ): Promise<AuthResult> {
    const storage = clientStorage()
    if (!storage) {
      error.value = 'unavailable'
      return { ok: false, error: 'storage' }
    }
    const normalized = identifier.trim().toLowerCase()
    if (!normalized || !password) return { ok: false, error: 'invalid' }
    const accountsResult = readBrowserStore<AccountProfile[]>(STORAGE_KEYS.accounts, [], (value) =>
      assertAccountRecords(value),
    )
    if (!accountsResult.ok) {
      error.value = accountsResult.error
      return { ok: false, error: 'storage' }
    }
    try {
      const list = accountsResult.value.map((entry) => ({ ...entry }))
      const hash = await hashPassword(password)
      let account = list.find(
        (entry) =>
          entry.role === role &&
          ((entry.email || '').trim().toLowerCase() === normalized ||
            (entry.phone || '').trim() === identifier.trim()) &&
          entry.password_hash === hash,
      )
      let changed = false

      if (!account) {
        const builtIn = list.find(
          (entry) =>
            entry.id === 'demo-' + role &&
            entry.email === role + '@kaupyacht.demo' &&
            entry.role === role,
        )
        if (
          builtIn &&
          !builtIn.password_hash &&
          normalized === role + '@kaupyacht.demo' &&
          password === 'Demo123!'
        ) {
          const repaired = { ...builtIn, password_hash: hash }
          list[list.indexOf(builtIn)] = repaired
          account = repaired
          changed = true
        }
      }

      if (
        !account &&
        normalized === role + '@kaupyacht.demo' &&
        password === 'Demo123!' &&
        !list.some(
          (entry) => entry.role === role && (entry.email || '').toLowerCase() === normalized,
        )
      ) {
        const created = demoAccount(role, hash)
        list.push(created)
        account = created
        changed = true
      }

      if (!account) return { ok: false, error: 'invalid' }
      const saved = commitIdentity(role, account, list, changed)
      return saved ? { ok: true } : { ok: false, error: 'storage' }
    } catch (cause) {
      error.value = classifyStorageError(cause)
      return { ok: false, error: 'storage' }
    }
  }

  async function register(
    role: 'buyer' | 'supplier',
    form: Record<string, unknown>,
  ): Promise<AuthResult> {
    const data: Record<string, unknown> = {
      ...form,
      role,
      email: String(form.email || '')
        .trim()
        .toLowerCase(),
      terms: Boolean(form.terms),
      supplier_terms: Boolean(form.supplier_terms),
      main_categories: Array.isArray(form.main_categories) ? form.main_categories.map(String) : [],
    }
    const fields = validateRegistration(data)
    if (Object.keys(fields).length) return { ok: false, error: 'validation', fields }

    const storage = clientStorage()
    if (!storage) {
      error.value = 'unavailable'
      return { ok: false, error: 'storage' }
    }
    const accountsResult = readBrowserStore<AccountProfile[]>(STORAGE_KEYS.accounts, [], (value) =>
      assertAccountRecords(value),
    )
    if (!accountsResult.ok) {
      error.value = accountsResult.error
      return { ok: false, error: 'storage' }
    }
    const email = String(data.email)
    if (
      accountsResult.value.some(
        (entry) => entry.role === role && (entry.email || '').toLowerCase() === email,
      )
    ) {
      return { ok: false, error: 'duplicate' }
    }

    try {
      const hash = await hashPassword(String(form.password || ''))
      const { password: _password, confirm_password: _confirm, ...safe } = data
      const account: AccountProfile = {
        ...safe,
        id: role + '-' + Date.now(),
        role,
        email,
        name: role === 'buyer' ? String(data.name || '') : String(data.contact || ''),
        password_hash: hash,
        created_at: new Date().toISOString(),
        verification_status: role === 'supplier' ? 'pending' : undefined,
        license: typeof data.license === 'string' ? data.license : '',
        certifications: [],
        photos: [],
      }
      const list = [...accountsResult.value, account]
      const saved = commitIdentity(role, account, list, true)
      return saved ? { ok: true } : { ok: false, error: 'storage' }
    } catch (cause) {
      error.value = classifyStorageError(cause)
      return { ok: false, error: 'storage' }
    }
  }

  function saveProfile(input: AccountProfile): boolean {
    const storage = clientStorage()
    if (!storage) {
      error.value = 'unavailable'
      return false
    }
    try {
      const saved = writeSupplierProfile(storage, input, {
        session: STORAGE_KEYS.session,
        accounts: STORAGE_KEYS.accounts,
        profile: STORAGE_KEYS.profile,
      })
      supplierProfile.value = saved
      accounts.value = readAccounts(storage)
      if (session.value?.id === saved.id) {
        const nextSession: SessionUser = {
          ...session.value,
          company: saved.company || '',
          name: saved.contact || saved.name || saved.company || '',
        }
        try {
          storage.setItem(STORAGE_KEYS.session, JSON.stringify(nextSession))
          session.value = nextSession
        } catch (cause) {
          error.value = classifyStorageError(cause)
          return false
        }
      }
      error.value = null
      return true
    } catch (cause) {
      error.value = classifyStorageError(cause)
      return false
    }
  }

  function simulateApproval(): boolean {
    if (!supplierProfile.value) return false
    return saveProfile({ ...supplierProfile.value, verification_status: 'verified' })
  }

  function logout(): boolean {
    const sessionResult = removeBrowserStore(STORAGE_KEYS.session)
    const profileResult = removeBrowserStore(STORAGE_KEYS.profile)
    if (!sessionResult.ok) {
      error.value = sessionResult.error
      return false
    }
    if (!profileResult.ok) {
      error.value = profileResult.error
      return false
    }
    session.value = null
    supplierProfile.value = null
    error.value = null
    return true
  }

  function handleStorage(event: StorageEvent) {
    if (
      event.key === null ||
      event.key === STORAGE_KEYS.session ||
      event.key === STORAGE_KEYS.accounts ||
      event.key === STORAGE_KEYS.profile
    ) {
      loadStored()
    }
  }

  onMounted(() => {
    loadStored()
    if (!listenerAttached) {
      window.addEventListener('storage', handleStorage)
      listenerAttached = true
    }
  })

  onBeforeUnmount(() => {
    if (listenerAttached) {
      window.removeEventListener('storage', handleStorage)
      listenerAttached = false
    }
  })

  const policy = computed<PermissionPolicy>(() => permissionPolicy(session.value))
  const isBuyer = computed(() => session.value?.role === 'buyer')
  const isSupplier = computed(() => session.value?.role === 'supplier')

  return {
    session,
    accounts,
    supplierProfile,
    error: readonly(error),
    ready: readonly(ready),
    policy,
    isBuyer,
    isSupplier,
    load: loadStored,
    login,
    register,
    saveProfile,
    simulateApproval,
    logout,
    permissions: policy,
  }
}
