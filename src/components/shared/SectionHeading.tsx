import { forwardRef } from 'react'
import { cn } from '@/lib/cn'
import { RevealText } from '@/components/motion/RevealText'
import { FadeInOnScroll } from '@/components/motion/FadeInOnScroll'

export interface SectionHeadingProps
  extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string
  headline: string
  subheadline?: string
  align?: 'left' | 'center'
}

export const SectionHeading = forwardRef<HTMLDivElement, SectionHeadingProps>(
  function SectionHeading(
    { eyebrow, headline, subheadline, align = 'left', className, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col gap-4',
          align === 'center' && 'items-center text-center',
          className,
        )}
        {...rest}
      >
        {eyebrow && (
          <FadeInOnScroll>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-blue">
              {eyebrow}
            </span>
          </FadeInOnScroll>
        )}
        <RevealText
          as="h2"
          text={headline}
          className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-white"
        />
        {subheadline && (
          <FadeInOnScroll delay={0.15}>
            <p className="max-w-2xl text-base md:text-lg text-muted leading-relaxed">
              {subheadline}
            </p>
          </FadeInOnScroll>
        )}
      </div>
    )
  },
)
