import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocationStore } from '@/store/useLocationStore'
import { getSkyWeather } from '@/services/weatherService'
import type { SkyWeather } from '@/types/weather'

const TTL_MS = 10 * 60 * 1000
const cache = new Map<string, { value: SkyWeather; expiresAt: number }>()

export interface UseSkyWeatherResult {
  data: SkyWeather | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useSkyWeather(): UseSkyWeatherResult {
  const location = useLocationStore((s) => s.location)
  const [data, setData] = useState<SkyWeather | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const lastGoodRef = useRef<SkyWeather | null>(null)

  const cacheKey = location
    ? `${location.latitude.toFixed(3)},${location.longitude.toFixed(3)},${location.timezone}`
    : null

  const fetchData = useCallback(
    async (bypassCache = false) => {
      if (!location || !cacheKey) return
      const now = Date.now()
      const cached = cache.get(cacheKey)
      if (!bypassCache && cached && cached.expiresAt > now) {
        setData(cached.value)
        lastGoodRef.current = cached.value
        return
      }
      setLoading(true)
      setError(null)
      try {
        const result = await getSkyWeather(location, location.timezone)
        cache.set(cacheKey, { value: result, expiresAt: now + TTL_MS })
        setData(result)
        lastGoodRef.current = result
      } catch (err) {
        setError((err as Error).message ?? 'Could not fetch weather')
        // Preserve last known good
        if (lastGoodRef.current) setData(lastGoodRef.current)
      } finally {
        setLoading(false)
      }
    },
    [cacheKey, location],
  )

  useEffect(() => {
    fetchData(false)
  }, [fetchData])

  return {
    data,
    loading,
    error,
    refetch: () => fetchData(true),
  }
}
