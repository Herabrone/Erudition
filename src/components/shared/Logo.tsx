import { forwardRef } from 'react'
import { cn } from '@/lib/cn'
import logoSrc from '@/assets/erudition-logo.png'

type LogoSize = 'sm' | 'md' | 'lg'

export interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: LogoSize
  withWordmark?: boolean
}

const sizeMap: Record<LogoSize, { img: string; text: string; gap: string }> = {
  sm: { img: 'h-6 w-6', text: 'text-base', gap: 'gap-2' },
  md: { img: 'h-10 w-10', text: 'text-2xl', gap: 'gap-3' },
  lg: { img: 'h-16 w-16', text: 'text-4xl', gap: 'gap-4' },
}

export const Logo = forwardRef<HTMLDivElement, LogoProps>(function Logo(
  { size = 'md', withWordmark = false, className, ...rest },
  ref,
) {
  const s = sizeMap[size]
  return (
    <div
      ref={ref}
      className={cn('inline-flex items-center', s.gap, className)}
      {...rest}
    >
      <img
        src={logoSrc}
        alt="Erudition"
        className={cn('object-contain select-none', s.img)}
        draggable={false}
      />
      {withWordmark && (
        <span
          className={cn(
            'font-display font-bold tracking-tight text-white leading-none',
            s.text,
          )}
        >
          Erudition
        </span>
      )}
    </div>
  )
})
