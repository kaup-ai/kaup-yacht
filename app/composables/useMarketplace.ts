import type {
  AccountProfile,
  AttachmentMeta,
  Inquiry,
  ProductDraft,
  SessionUser,
  StoreError,
} from '#shared/types/catalog'
import { validateProfile, writeSupplierProfile } from '#shared/utils/accounts'
import { replyRfq, viewRfq } from '#shared/utils/inquiries'
import {
  STORAGE_KEYS,
  assertAccountRecords,
  assertDraftProductRecords,
  assertInquiryRecords,
  assertProfileObject,
  classifyStorageError,
  readJsonResult,
} from '#shared/utils/storage'
import {
  clientStorage,
  migrateBrowserStorage,
  readBrowserStore,
  writeBrowserStore,
} from './useBrowserStore'

const rfqsStateKey = 'ky-rfqs'
const draftsStateKey = 'ky-drafts'

export function useMarketplace() {
  const rfqs = useState<Inquiry[]>(rfqsStateKey, () => [])
  const drafts = useState<ProductDraft[]>(draftsStateKey, () => [])
  const error = ref<StoreError | null>(null)
  const ready = ref(false)
  let listenerAttached = false

  function loadStored() {
    const migration = migrateBrowserStorage()
    if (!migration.ok && migration.error !== 'unavailable') error.value = migration.error

    const rfqResult = readBrowserStore<Inquiry[]>(STORAGE_KEYS.inquiries, [], (value) =>
      assertInquiryRecords(value),
    )
    const draftResult = readBrowserStore<ProductDraft[]>(STORAGE_KEYS.drafts, [], (value) =>
      assertDraftProductRecords(value),
    )
    if (rfqResult.ok) rfqs.value = rfqResult.value
    if (draftResult.ok) drafts.value = draftResult.value
    if (!rfqResult.ok) error.value = rfqResult.error
    else if (!draftResult.ok) error.value = draftResult.error
    else if (migration.ok || migration.error === 'unavailable') error.value = null
    ready.value = true
  }

  function readFreshInquiries(): Inquiry[] | null {
    const result = readBrowserStore<Inquiry[]>(STORAGE_KEYS.inquiries, [], (value) =>
      assertInquiryRecords(value),
    )
    if (!result.ok) {
      error.value = result.error
      return null
    }
    return result.value
  }

  function readFreshDrafts(): ProductDraft[] | null {
    const result = readBrowserStore<ProductDraft[]>(STORAGE_KEYS.drafts, [], (value) =>
      assertDraftProductRecords(value),
    )
    if (!result.ok) {
      error.value = result.error
      return null
    }
    return result.value
  }

  function createInquiry(inquiry: Inquiry): boolean {
    const list = readFreshInquiries()
    if (!list) return false
    const next = [...list, inquiry]
    const result = writeBrowserStore(STORAGE_KEYS.inquiries, next)
    if (!result.ok) {
      error.value = result.error
      return false
    }
    rfqs.value = next
    error.value = null
    return true
  }

  function markInquiryViewed(id: string): boolean {
    const list = readFreshInquiries()
    if (!list) return false
    const index = list.findIndex((entry) => entry.id === id)
    if (index < 0) return false
    const current = list[index]
    if (!current) return false
    const updated = viewRfq(current)
    if (updated === current) {
      rfqs.value = list
      return true
    }
    const next = [...list]
    next[index] = updated
    const result = writeBrowserStore(STORAGE_KEYS.inquiries, next)
    if (!result.ok) {
      error.value = result.error
      return false
    }
    rfqs.value = next
    error.value = null
    return true
  }

  function replyToInquiry(
    id: string,
    message: string,
    attachments: AttachmentMeta[] = [],
  ): { ok: boolean; error?: StoreError | 'empty' | 'missing' } {
    if (!message.trim()) return { ok: false, error: 'empty' }
    const list = readFreshInquiries()
    if (!list) return { ok: false, error: error.value || 'unavailable' }
    const index = list.findIndex((entry) => entry.id === id)
    if (index < 0) return { ok: false, error: 'missing' }
    const current = list[index]
    if (!current) return { ok: false, error: 'missing' }
    const next = [...list]
    next[index] = replyRfq(current, message, attachments)
    const result = writeBrowserStore(STORAGE_KEYS.inquiries, next)
    if (!result.ok) {
      error.value = result.error
      return { ok: false, error: result.error }
    }
    rfqs.value = next
    error.value = null
    return { ok: true }
  }

  function saveDraft(
    draft: ProductDraft,
    profile?: AccountProfile | null,
  ): { ok: boolean; error?: StoreError } {
    const storage = clientStorage()
    if (!storage) {
      error.value = 'unavailable'
      return { ok: false, error: 'unavailable' }
    }
    const existing = readFreshDrafts()
    if (!existing) return { ok: false, error: error.value || 'unavailable' }

    const next = [...existing]
    const index = next.findIndex((entry) => entry.id === draft.id)
    if (index >= 0) next[index] = draft
    else next.push(draft)

    if (profile) {
      if (Object.keys(validateProfile(profile)).length) {
        error.value = 'invalid'
        return { ok: false, error: 'invalid' }
      }
      const profileCheck = readJsonResult<AccountProfile | null>(
        storage,
        STORAGE_KEYS.profile,
        null,
        (value) => (value === null ? null : assertProfileObject(value)),
      )
      if (!profileCheck.ok) {
        error.value = profileCheck.error
        return { ok: false, error: profileCheck.error }
      }
      const accountsCheck = readJsonResult<AccountProfile[]>(
        storage,
        STORAGE_KEYS.accounts,
        [],
        (value) => assertAccountRecords(value),
      )
      if (!accountsCheck.ok) {
        error.value = accountsCheck.error
        return { ok: false, error: accountsCheck.error }
      }
      const oldDrafts = storage.getItem(STORAGE_KEYS.drafts)
      try {
        storage.setItem(STORAGE_KEYS.drafts, JSON.stringify(next))
      } catch (cause) {
        error.value = classifyStorageError(cause)
        return { ok: false, error: error.value }
      }
      try {
        const savedProfile = writeSupplierProfile(storage, profile)
        const sessionResult = readJsonResult<SessionUser | null>(
          storage,
          STORAGE_KEYS.session,
          null,
          (value) => (value === null ? null : (assertProfileObject(value) as SessionUser)),
        )
        if (sessionResult.ok && sessionResult.value?.id === savedProfile.id) {
          writeBrowserStore(STORAGE_KEYS.session, {
            ...sessionResult.value,
            company: savedProfile.company || '',
            name: savedProfile.contact || savedProfile.name || savedProfile.company || '',
          })
        }
      } catch (cause) {
        try {
          if (oldDrafts === null) storage.removeItem(STORAGE_KEYS.drafts)
          else storage.setItem(STORAGE_KEYS.drafts, oldDrafts)
        } catch {
          // Best-effort rollback of drafts when profile persistence fails.
        }
        error.value = classifyStorageError(cause)
        return { ok: false, error: error.value }
      }
      drafts.value = next
      error.value = null
      return { ok: true }
    }

    const result = writeBrowserStore(STORAGE_KEYS.drafts, next)
    if (!result.ok) {
      error.value = result.error
      return { ok: false, error: result.error }
    }
    drafts.value = next
    error.value = null
    return { ok: true }
  }

  function handleStorage(event: StorageEvent) {
    if (
      event.key === null ||
      event.key === STORAGE_KEYS.inquiries ||
      event.key === STORAGE_KEYS.drafts ||
      event.key === STORAGE_KEYS.session ||
      event.key === STORAGE_KEYS.accounts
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

  return {
    rfqs,
    drafts,
    error: readonly(error),
    ready: readonly(ready),
    load: loadStored,
    createInquiry,
    markInquiryViewed,
    replyToInquiry,
    saveDraft,
  }
}
