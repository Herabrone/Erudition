import { MapPin } from 'lucide-react'
import { useLocationStore } from '@/store/useLocationStore'
import { OverviewCard } from './OverviewCard'

export interface YourSkyCardProps {
  /** When provided, supersedes placeholder copy with real sun times. */
  sunrise?: string
  sunset?: string
  loading?: boolean
  error?: string | null
  onRetry?: () => void
}

function formatTime(iso?: string): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function YourSkyCard({
  sunrise,
  sunset,
  loading,
  error,
  onRetry,
}: YourSkyCardProps) {
  const location = useLocationStore((s) => s.location)
  const name = location?.name ?? 'Your sky'
  const region = [location?.admin1, location?.country]
    .filter(Boolean)
    .join(', ')

  const primary = name
  const secondary = sunrise || sunset
    ? `Sunrise ${formatTime(sunrise)} · Sunset ${formatTime(sunset)}`
    : region || 'Your local sky tonight'

  return (
    <OverviewCard
      icon={MapPin}
      title="Your sky"
      primary={primary}
      secondary={secondary}
      loading={loading}
      error={error}
      onRetry={onRetry}
    />
  )
}
