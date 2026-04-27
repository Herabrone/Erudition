import { Cloud } from 'lucide-react'
import { OverviewCard } from './OverviewCard'

export type ViewingLabel = 'Excellent' | 'Good' | 'Fair' | 'Poor'

export interface SkyConditionsCardProps {
  cloudCover?: number
  temperatureC?: number
  viewingScore?: number
  viewingLabel?: ViewingLabel
  loading?: boolean
  error?: string | null
  onRetry?: () => void
}

const labelColor: Record<ViewingLabel, string> = {
  Excellent: 'bg-green-500/15 text-green-300 border-green-500/30',
  Good: 'bg-blue/15 text-blue border-blue/30',
  Fair: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Poor: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
}

export function SkyConditionsCard({
  cloudCover,
  temperatureC,
  viewingScore,
  viewingLabel,
  loading,
  error,
  onRetry,
}: SkyConditionsCardProps) {
  const hasData = typeof cloudCover === 'number'

  const primary = hasData
    ? `${Math.round(cloudCover)}% cloud`
    : 'Clear · 8°C' // placeholder until Phase 5 wires real data

  const secondary = hasData
    ? `${typeof temperatureC === 'number' ? `${Math.round(temperatureC)}°C` : '—'} · ${
        typeof viewingScore === 'number'
          ? `Viewing score ${viewingScore}`
          : 'Stargazing conditions tonight'
      }`
    : 'Conditions for stargazing tonight'

  const badge = viewingLabel ? (
    <span
      className={`text-xs px-2 py-0.5 rounded-full border ${labelColor[viewingLabel]}`}
    >
      {viewingLabel}
    </span>
  ) : null

  return (
    <OverviewCard
      icon={Cloud}
      title="Sky conditions"
      primary={primary}
      secondary={secondary}
      badge={badge}
      loading={loading}
      error={error}
      onRetry={onRetry}
    />
  )
}
