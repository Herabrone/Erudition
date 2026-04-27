import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

type Size = 'sm' | 'md' | 'lg'

export interface GradientButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: Size
}

const sizeMap: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export const GradientButton = forwardRef<HTMLButtonElement, GradientButtonProps>(
  function GradientButton(
    { size = 'md', className, children, type = 'button', ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'relative inline-flex items-center justify-center gap-2',
          'rounded-full font-display font-bold text-white tracking-tight',
          'bg-erudition-gradient shadow-glow-purple',
          'transition-transform duration-200 ease-out will-change-transform',
          'hover:scale-[1.02] active:scale-[0.98]',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
          'disabled:opacity-50 disabled:pointer-events-none',
          sizeMap[size],
          className,
        )}
        {...rest}
      >
        {children}
      </button>
    )
  },
)
