export interface HourlyForecast {
  time: string[]
  cloud_cover: number[]
  visibility: number[]
  temperature_2m: number[]
  precipitation_probability: number[]
}

export interface DailyForecast {
  time: string[]
  sunrise: string[]
  sunset: string[]
}

export interface OpenMeteoResponse {
  latitude: number
  longitude: number
  timezone: string
  hourly: HourlyForecast
  daily: DailyForecast
}

export type ViewingLabel = 'Excellent' | 'Good' | 'Fair' | 'Poor'

export interface SkyWeather {
  observedAt: string
  cloudCover: number
  visibilityMeters: number
  temperatureC: number
  precipitationProbability: number
  viewingScore: number
  viewingLabel: ViewingLabel
  sunrise?: string
  sunset?: string
}
