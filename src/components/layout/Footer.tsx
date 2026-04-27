import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {}

export const Footer = forwardRef<HTMLElement, FooterProps>(function Footer(
  { className, ...rest },
  ref,
) {
  return (
    <footer
      ref={ref}
      className={cn(
        'mt-24 border-t border-white/5 bg-bg/40 backdrop-blur-sm',
        className,
      )}
      {...rest}
    >
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
        <span>© {new Date().getFullYear()} Erudition</span>
        <span className="font-display tracking-wide">
          Look up. The sky is rarely the same twice.
        </span>
      </div>
    </footer>
  )
})
