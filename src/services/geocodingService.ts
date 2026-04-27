import type { Coords, LocationResult, UserLocation } from '@/types/location'

const SEARCH_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search'
const REVERSE_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/reverse'

interface RawHit {
  id: number
  name: string
  admin1?: string
  country: string
  latitude: number
  longitude: number
  timezone: string
  population?: number
}

/**
 * Search city names. Returns up to `count` results.
 * Caller should debounce input.
 */
export async function searchLocations(
  query: string,
  signal?: AbortSignal,
  count = 5,
): Promise<LocationResult[]> {
  const trimmed = query.trim()
  if (trimmed.length < 2) return []

  const url = `${SEARCH_ENDPOINT}?name=${encodeURIComponent(
    trimmed,
  )}&count=${count}&language=en&format=json`

  const res = await fetch(url, { signal })
  if (!res.ok) {
    throw new Error(`Geocoding search failed (${res.status})`)
  }
  const data = (await res.json()) as { results?: RawHit[] }
  return (data.results ?? []).map(toResult)
}

/**
 * Reverse-geocode coordinates to a UserLocation. Uses Open-Meteo's
 * reverse endpoint when available; falls back to a coordinate-only
 * UserLocation if it fails.
 */
export async function reverseGeocode(
  coords: Coords,
  signal?: AbortSignal,
): Promise<UserLocation> {
  try {
    const url = `${REVERSE_ENDPOINT}?latitude=${coords.latitude}&longitude=${coords.longitude}&language=en&format=json`
    const res = await fetch(url, { signal })
    if (!res.ok) throw new Error(`reverse failed: ${res.status}`)
    const data = (await res.json()) as { results?: RawHit[] }
    const hit = data.results?.[0]
    if (hit) {
      return {
        name: hit.name,
        admin1: hit.admin1,
        country: hit.country,
        latitude: coords.latitude,
        longitude: coords.longitude,
        timezone: hit.timezone ?? guessTimezone(),
        source: 'browser',
      }
    }
  } catch {
    /* fall through */
  }

  return {
    name: 'Your location',
    country: '',
    latitude: coords.latitude,
    longitude: coords.longitude,
    timezone: guessTimezone(),
    source: 'browser',
  }
}

function toResult(h: RawHit): LocationResult {
  return {
    id: h.id,
    name: h.name,
    admin1: h.admin1,
    country: h.country,
    latitude: h.latitude,
    longitude: h.longitude,
    timezone: h.timezone,
    population: h.population,
  }
}

function guessTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
  } catch {
    return 'UTC'
  }
}

export function resultToUserLocation(
  r: LocationResult,
  source: UserLocation['source'] = 'manual',
): UserLocation {
  return {
    name: r.name,
    admin1: r.admin1,
    country: r.country,
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone,
    source,
  }
}
