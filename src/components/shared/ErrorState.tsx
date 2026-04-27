import { forwardRef } from 'react'
import { AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  message?: string
  /** Optional retry control (e.g., a <GradientButton>). */
  children?: React.ReactNode
}

export const ErrorState = forwardRef<HTMLDivElement, ErrorStateProps>(
  function ErrorState(
    {
      title = 'Something went wrong',
      message = 'Please try again in a moment.',
      className,
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          'flex flex-col items-center text-center gap-4 p-8',
          'bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl',
          className,
        )}
        {...rest}
      >
        <div className="grid place-items-center w-12 h-12 rounded-full bg-magenta/15 text-magenta">
          <AlertTriangle aria-hidden className="w-6 h-6" />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="font-display font-bold text-xl text-white">{title}</h3>
          <p className="text-sm text-muted max-w-md">{message}</p>
        </div>
        {children}
      </div>
    )
  },
)
