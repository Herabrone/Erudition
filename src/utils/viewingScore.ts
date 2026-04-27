import type { ViewingLabel } from '@/types/weather'

export function calculateViewingScore(params: {
  cloudCover: number
  precipitationProbability: number
  visibilityMeters: number
}): number {
  const { cloudCover, precipitationProbability, visibilityMeters } = params
  let score = 100
  score -= cloudCover * 0.7
  score -= precipitationProbability * 0.5
  if (visibilityMeters < 5000) score -= 30
  else if (visibilityMeters < 10000) score -= 15
  return Math.max(0, Math.min(100, Math.round(score)))
}

export function viewingScoreLabel(score: number): ViewingLabel {
  if (score >= 80) return 'Excellent'
  if (score >= 60) return 'Good'
  if (score >= 40) return 'Fair'
  return 'Poor'
}
