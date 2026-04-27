import { apiClient } from './apiClient'
import type { ApodResponse } from '@/types/nasa'

const APOD_URL = 'https://api.nasa.gov/planetary/apod'

export async function getApod(signal?: AbortSignal): Promise<ApodResponse> {
  const apiKey = import.meta.env.VITE_NASA_API_KEY ?? 'DEMO_KEY'
  const url = `${APOD_URL}?api_key=${encodeURIComponent(apiKey)}&thumbs=true`
  return apiClient.get<ApodResponse>(url, { signal })
}
