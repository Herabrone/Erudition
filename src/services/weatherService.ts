import { apiClient } from './apiClient'
import type {
  OpenMeteoResponse,
  SkyWeather,
} from '@/types/weather'
import type { Coords } from '@/types/location'
import {
  calculateViewingScore,
  viewingScoreLabel,
} from '@/utils/viewingScore'

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

function buildUrl(coords: Coords, timezone: string): string {
  const params = new URLSearchParams({
    latitude: String(coords.latitude),
    longitude: String(coords.longitude),
    timezone,
    hourly:
      'cloud_cover,visibility,temperature_2m,precipitation_probability',
    daily: 'sunrise,sunset',
    forecast_days: '2',
  })
  return `${FORECAST_URL}?${params.toString()}`
}

/** Find the index of the hourly slot closest to today's 22:00 in the API's local time. */
function pickNightSlot(times: string[]): number {
  if (times.length === 0) return 0
  // Open-Meteo returns timestamps in local time when `timezone` is set
  // (e.g. "2026-04-27T22:00"). We compare against today's 22:00 in the same
  // local frame by using the first timestamp's date as "today".
  const firstDate = times[0]?.slice(0, 10)
  const target = `${firstDate}T22:00`
  // Try exact match first
  const exact = times.indexOf(target)
  if (exact >= 0) return exact

  // Otherwise pick by minimum absolute hour distance
  const targetMs = new Date(target).getTime()
  let bestIdx = 0
  let bestDelta = Infinity
  for (let i = 0; i < times.length; i++) {
    const ms = new Date(times[i]).getTime()
    if (Number.isNaN(ms)) continue
    const delta = Math.abs(ms - targetMs)
    if (delta < bestDelta) {
      bestDelta = delta
      bestIdx = i
    }
  }
  return bestIdx
}

export async function getSkyWeather(
  coords: Coords,
  timezone: string,
  signal?: AbortSignal,
): Promise<SkyWeather> {
  const url = buildUrl(coords, timezone)
  const data = await apiClient.get<OpenMeteoResponse>(url, { signal })

  const idx = pickNightSlot(data.hourly.time)
  const cloudCover = data.hourly.cloud_cover[idx] ?? 0
  const visibilityMeters = data.hourly.visibility[idx] ?? 10000
  const temperatureC = data.hourly.temperature_2m[idx] ?? 0
  const precipitationProbability =
    data.hourly.precipitation_probability[idx] ?? 0

  const viewingScore = calculateViewingScore({
    cloudCover,
    precipitationProbability,
    visibilityMeters,
  })

  return {
    observedAt: data.hourly.time[idx] ?? new Date().toISOString(),
    cloudCover,
    visibilityMeters,
    temperatureC,
    precipitationProbability,
    viewingScore,
    viewingLabel: viewingScoreLabel(viewingScore),
    sunrise: data.daily?.sunrise?.[0],
    sunset: data.daily?.sunset?.[0],
  }
}
