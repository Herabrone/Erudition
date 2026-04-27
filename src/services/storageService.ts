/**
 * Tiny typed wrapper around localStorage with safe JSON
 * serialization and graceful fallback when storage is unavailable
 * (private browsing, disabled cookies, SSR).
 */
function isAvailable(): boolean {
  try {
    if (typeof window === 'undefined') return false
    const k = '__erudition_probe__'
    window.localStorage.setItem(k, '1')
    window.localStorage.removeItem(k)
    return true
  } catch {
    return false
  }
}

const available = isAvailable()

export const storageService = {
  get<T>(key: string): T | null {
    if (!available) return null
    try {
      const raw = window.localStorage.getItem(key)
      if (raw == null) return null
      return JSON.parse(raw) as T
    } catch {
      return null
    }
  },

  set<T>(key: string, value: T): void {
    if (!available) return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* swallow quota / serialization errors */
    }
  },

  remove(key: string): void {
    if (!available) return
    try {
      window.localStorage.removeItem(key)
    } catch {
      /* noop */
    }
  },
}

/** Centralized storage keys to avoid string drift. */
export const STORAGE_KEYS = {
  location: 'erudition.location.v1',
  permissionStatus: 'erudition.location.permission.v1',
} as const
