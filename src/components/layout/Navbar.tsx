import { forwardRef } from 'react'
import { cn } from '@/lib/cn'
import { Logo } from '@/components/shared/Logo'

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {}

export const Navbar = forwardRef<HTMLElement, NavbarProps>(function Navbar(
  { className, ...rest },
  ref,
) {
  return (
    <header
      ref={ref}
      className={cn(
        'sticky top-0 z-30 w-full',
        'border-b border-white/5 bg-bg/40 backdrop-blur-md',
        className,
      )}
      {...rest}
    >
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Logo size="sm" withWordmark />
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
          <span className="hover:text-white transition-colors cursor-pointer">
            Tonight
          </span>
          <span className="hover:text-white transition-colors cursor-pointer">
            Discover
          </span>
          <span className="hover:text-white transition-colors cursor-pointer">
            Learn
          </span>
        </nav>
      </div>
    </header>
  )
})
