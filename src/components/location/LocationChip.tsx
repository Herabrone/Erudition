import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import { cn } from '@/lib/cn'
import { useLocationStore } from '@/store/useLocationStore'
import { LocationModal } from './LocationModal'

export interface LocationChipProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

function formatLocation(
  name: string,
  admin1?: string,
  country?: string,
): string {
  const parts = [name, admin1, country].filter(Boolean) as string[]
  return parts.slice(0, 2).join(', ')
}

export function LocationChip({ className, ...rest }: LocationChipProps) {
  const location = useLocationStore((s) => s.location)
  const resolved = useLocationStore((s) => s.resolved)
  const [open, setOpen] = useState(false)

  if (!resolved) return null

  const label = location
    ? formatLocation(location.name, location.admin1, location.country)
    : 'Set location'

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          'inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium',
          'bg-white/5 border border-white/10 text-white',
          'hover:bg-white/10 hover:border-blue/40 transition-colors',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue',
          className,
        )}
        aria-label={`Current location: ${label}. Change location.`}
        {...rest}
      >
        <MapPin className="w-3.5 h-3.5 text-blue" aria-hidden />
        <span className="max-w-[160px] truncate">{label}</span>
        <span className="text-muted hidden sm:inline">·</span>
        <span className="text-muted hidden sm:inline">Change</span>
      </button>

      <AnimatePresence>
        {open && <LocationModal onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  )
}
