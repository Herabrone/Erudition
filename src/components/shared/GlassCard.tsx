import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

type Glow = 'blue' | 'purple' | 'none'

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: Glow
  as?: 'div' | 'section' | 'article'
}

const glowMap: Record<Glow, string> = {
  blue: 'shadow-glow-blue',
  purple: 'shadow-glow-purple',
  none: '',
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  function GlassCard(
    { glow = 'none', className, children, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6',
          glowMap[glow],
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    )
  },
)
