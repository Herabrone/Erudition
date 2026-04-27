export interface Coords {
  latitude: number
  longitude: number
}

export interface UserLocation {
  name: string
  admin1?: string
  country: string
  latitude: number
  longitude: number
  timezone: string
  /** Distinguishes browser-geolocated vs manually picked. */
  source?: 'browser' | 'manual' | 'default'
}

/** Open-Meteo geocoding result (subset). */
export interface LocationResult {
  id: number
  name: string
  admin1?: string
  country: string
  latitude: number
  longitude: number
  timezone: string
  population?: number
}

export type PermissionStatus = 'unknown' | 'granted' | 'denied' | 'manual'

export const DEFAULT_LOCATION: UserLocation = {
  name: 'Winnipeg',
  admin1: 'Manitoba',
  country: 'Canada',
  latitude: 49.8951,
  longitude: -97.1384,
  timezone: 'America/Winnipeg',
  source: 'default',
}
