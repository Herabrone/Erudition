import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

export interface LoadingStateProps
  extends React.HTMLAttributes<HTMLDivElement> {
  lines?: number
}

export const LoadingState = forwardRef<HTMLDivElement, LoadingStateProps>(
  function LoadingState({ lines = 3, className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        role="status"
        aria-busy="true"
        aria-live="polite"
        className={cn('flex flex-col gap-3 w-full', className)}
        {...rest}
      >
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-4 rounded-full overflow-hidden relative',
              'bg-white/5',
            )}
            style={{ width: `${90 - i * 12}%` }}
          >
            <div
              className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/15 to-transparent"
            />
          </div>
        ))}
        <style>{`@keyframes shimmer { 100% { transform: translateX(100%); } }`}</style>
        <span className="sr-only">Loading…</span>
      </div>
    )
  },
)
