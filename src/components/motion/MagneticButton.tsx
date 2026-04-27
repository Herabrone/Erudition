import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/lib/reduced-motion'

export interface MagneticButtonProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Activation radius in pixels around the button center. */
  radius?: number
  /** Maximum displacement in pixels at the edge of the radius. */
  strength?: number
}

export function MagneticButton({
  radius = 100,
  strength = 14,
  className,
  children,
  ...rest
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 20, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 200, damping: 20, mass: 0.6 })

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return
    const el = wrapperRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.hypot(dx, dy)
    if (dist > radius) {
      x.set(0)
      y.set(0)
      return
    }
    const factor = (1 - dist / radius) * strength
    x.set((dx / Math.max(dist, 0.0001)) * factor)
    y.set((dy / Math.max(dist, 0.0001)) * factor)
  }

  const onPointerLeave = () => {
    x.set(0)
    y.set(0)
  }

  if (reduced) {
    return (
      <div ref={wrapperRef} className={cn('inline-block', className)} {...rest}>
        {children}
      </div>
    )
  }

  return (
    <div
      ref={wrapperRef}
      className={cn('inline-block', className)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      {...rest}
    >
      <motion.div
        style={{ x: springX, y: springY, willChange: 'transform' }}
        className="inline-block"
      >
        {children}
      </motion.div>
    </div>
  )
}
