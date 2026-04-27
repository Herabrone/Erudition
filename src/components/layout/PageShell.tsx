import { forwardRef } from 'react'
import { cn } from '@/lib/cn'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export interface PageShellProps extends React.HTMLAttributes<HTMLDivElement> {
  withChrome?: boolean
}

export const PageShell = forwardRef<HTMLDivElement, PageShellProps>(
  function PageShell(
    { withChrome = true, className, children, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn('relative min-h-full flex flex-col', className)}
        {...rest}
      >
        {withChrome && <Navbar />}
        <div className="flex-1 relative pt-16">{children}</div>
        {withChrome && <Footer />}
      </div>
    )
  },
)
