import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/lib/reduced-motion'

export interface ParallaxLayerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** 1 = neutral, <1 = slower (further), >1 = faster (closer). */
  speed?: number
  /** Translate magnitude in px applied across the scroll range. */
  range?: number
}

export function ParallaxLayer({
  speed = 1,
  range = 120,
  className,
  children,
  ...rest
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const delta = (speed - 1) * range
  const y = useTransform(scrollYProgress, [0, 1], [delta, -delta])

  if (reduced) {
    return (
      <div ref={ref} className={cn(className)} {...rest}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      style={{ y, willChange: 'transform' }}
      {...(rest as object)}
    >
      {children}
    </motion.div>
  )
}
