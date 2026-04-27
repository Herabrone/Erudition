import { useCallback, useEffect, useRef, useState } from 'react'
import { getApod } from '@/services/nasaService'
import type { ApodResponse } from '@/types/nasa'

const TTL_MS = 10 * 60 * 1000
let cached: { value: ApodResponse; expiresAt: number } | null = null

export interface UseApodResult {
  data: ApodResponse | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useApod(): UseApodResult {
  const [data, setData] = useState<ApodResponse | null>(cached?.value ?? null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const lastGoodRef = useRef<ApodResponse | null>(cached?.value ?? null)

  const fetchData = useCallback(async (bypassCache = false) => {
    const now = Date.now()
    if (!bypassCache && cached && cached.expiresAt > now) {
      setData(cached.value)
      lastGoodRef.current = cached.value
      return
    }
    setLoading(true)
    setError(null)
    try {
      const result = await getApod()
      cached = { value: result, expiresAt: now + TTL_MS }
      setData(result)
      lastGoodRef.current = result
    } catch (err) {
      setError((err as Error).message ?? 'Could not fetch APOD')
      if (lastGoodRef.current) setData(lastGoodRef.current)
    } finally {
      setLoading(false)
    }
  }, [])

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
