import type { StorageLike, StoreError, StoreResult } from '#shared/types/catalog'
import {
  migrateLegacyStorage,
  readJsonResult,
  removeStoredValue,
  writeJsonResult,
} from '#shared/utils/storage'

export type { StoreError, StoreResult }

export function clientStorage(): StorageLike | null {
  if (!import.meta.client) return null
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function readBrowserStore<T>(
  key: string,
  fallback: T,
  validate?: (value: unknown) => T,
): StoreResult<T> {
  if (!import.meta.client) return { ok: true, value: fallback }
  const storage = clientStorage()
  if (!storage) return { ok: false, error: 'unavailable' }
  return readJsonResult(storage, key, fallback, validate)
}

export function writeBrowserStore<T>(key: string, value: T): StoreResult<T> {
  if (!import.meta.client) return { ok: false, error: 'unavailable' }
  const storage = clientStorage()
  if (!storage) return { ok: false, error: 'unavailable' }
  return writeJsonResult(storage, key, value)
}

export function removeBrowserStore(key: string): StoreResult<null> {
  if (!import.meta.client) return { ok: false, error: 'unavailable' }
  const storage = clientStorage()
  if (!storage) return { ok: false, error: 'unavailable' }
  return removeStoredValue(storage, key)
}

export function migrateBrowserStorage(): StoreResult<{ migrated: string[] }> {
  if (!import.meta.client) return { ok: true, value: { migrated: [] } }
  const storage = clientStorage()
  if (!storage) return { ok: false, error: 'unavailable' }
  return migrateLegacyStorage(storage)
}

// Keep the buyer's explicit RFQ preference within this tab, even on locale changes.
export function tabStorage(): StorageLike | null {
  if (!import.meta.client) return null
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}
