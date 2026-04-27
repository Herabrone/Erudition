import { create } from 'zustand'
import type { PermissionStatus, UserLocation } from '@/types/location'
import { DEFAULT_LOCATION } from '@/types/location'
import { storageService, STORAGE_KEYS } from '@/services/storageService'
import {
  getBrowserLocation,
  GeolocationError,
} from '@/services/locationService'
import { reverseGeocode } from '@/services/geocodingService'

interface LocationState {
  location: UserLocation | null
  permissionStatus: PermissionStatus
  loading: boolean
  error: string | null
  /** True once the store has decided what location to show
   *  (either user-provided or DEFAULT_LOCATION fallback). */
  resolved: boolean

  hydrate: () => void
  requestBrowserLocation: () => Promise<void>
  setManualLocation: (loc: UserLocation) => void
  useDefault: () => void
  clearLocation: () => void
}

const persistedLocation =
  storageService.get<UserLocation>(STORAGE_KEYS.location)
const persistedPermission =
  storageService.get<PermissionStatus>(STORAGE_KEYS.permissionStatus) ??
  'unknown'

export const useLocationStore = create<LocationState>((set, get) => ({
  location: persistedLocation,
  permissionStatus: persistedPermission,
  loading: false,
  error: null,
  resolved: persistedLocation != null,

  hydrate: () => {
    const stored = storageService.get<UserLocation>(STORAGE_KEYS.location)
    if (stored) {
      set({ location: stored, resolved: true })
    }
  },

  requestBrowserLocation: async () => {
    if (get().loading) return
    set({ loading: true, error: null })
    try {
      const coords = await getBrowserLocation()
      const loc = await reverseGeocode(coords)
      storageService.set(STORAGE_KEYS.location, loc)
      storageService.set(STORAGE_KEYS.permissionStatus, 'granted')
      set({
        location: loc,
        permissionStatus: 'granted',
        loading: false,
        error: null,
        resolved: true,
      })
    } catch (err) {
      const e = err as GeolocationError
      const status: PermissionStatus =
        e.code === 'denied' ? 'denied' : get().permissionStatus
      storageService.set(STORAGE_KEYS.permissionStatus, status)
      set({
        loading: false,
        error: e.message ?? 'Could not get your location.',
        permissionStatus: status,
      })
      throw err
    }
  },

  setManualLocation: (loc) => {
    const stamped: UserLocation = { ...loc, source: 'manual' }
    storageService.set(STORAGE_KEYS.location, stamped)
    storageService.set(STORAGE_KEYS.permissionStatus, 'manual')
    set({
      location: stamped,
      permissionStatus: 'manual',
      resolved: true,
      error: null,
    })
  },

  useDefault: () => {
    const current = get().location
    if (current) return
    set({ location: DEFAULT_LOCATION, resolved: true })
  },

  clearLocation: () => {
    storageService.remove(STORAGE_KEYS.location)
    storageService.set(STORAGE_KEYS.permissionStatus, 'unknown')
    set({
      location: null,
      permissionStatus: 'unknown',
      resolved: false,
      error: null,
    })
  },
}))

/**
 * Soft-fallback timer: kick the store into using DEFAULT_LOCATION
 * after 2 seconds if the user hasn't resolved a location yet.
 * Continue trying browser geolocation in the background for users
 * who previously granted permission.
 */
export function bootstrapLocation(): () => void {
  const state = useLocationStore.getState()

  // Returning visitor with stored location → nothing to do.
  if (state.location) return () => {}

  let cancelled = false

  // 2-second soft fallback to default
  const fallbackTimer = window.setTimeout(() => {
    if (cancelled) return
    if (!useLocationStore.getState().location) {
      useLocationStore.getState().useDefault()
    }
  }, 2000)

  // If user previously granted, try silently in background.
  if (state.permissionStatus === 'granted') {
    state.requestBrowserLocation().catch(() => {
      /* swallow — fallback already covers UX */
    })
  }

  return () => {
    cancelled = true
    window.clearTimeout(fallbackTimer)
  }
}
