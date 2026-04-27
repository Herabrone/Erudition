import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { GlassCard } from '@/components/shared/GlassCard'
import { LoadingState } from '@/components/shared/LoadingState'
import { cn } from '@/lib/cn'

export interface OverviewCardProps {
  icon: LucideIcon
  title: string
  primary?: React.ReactNode
  secondary?: React.ReactNode
  badge?: React.ReactNode
  loading?: boolean
  error?: string | null
  onRetry?: () => void
  className?: string
}

/**
 * Shared visual base for the three Tonight overview cards.
 * Handles loading + error states uniformly so the variants only
 * need to focus on their own data layout.
 */
export function OverviewCard({
  icon: Icon,
  title,
  primary,
  secondary,
  badge,
  loading,
  error,
  onRetry,
  className,
}: OverviewCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 250, damping: 22 }}
      className={cn('h-full', className)}
    >
      <GlassCard className="h-full flex flex-col gap-4 transition-shadow hover:ring-1 hover:ring-blue/30 hover:shadow-glow-blue">
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted">
            <Icon className="w-4 h-4 text-blue" aria-hidden />
            <span>{title}</span>
          </div>
          {badge}
        </header>

        {loading ? (
          <LoadingState lines={2} />
        ) : error ? (
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted">{error}</p>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="self-start text-sm text-blue hover:text-white transition-colors"
              >
                Try again
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            {primary && (
              <div className="font-display text-2xl md:text-3xl text-white">
                {primary}
              </div>
            )}
            {secondary && (
              <div className="text-sm text-muted">{secondary}</div>
            )}
          </div>
        )}
      </GlassCard>
    </motion.div>
  )
}
