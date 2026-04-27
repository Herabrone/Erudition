import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { transitionSmooth } from '@/lib/motion'

export interface FadeInOnScrollProps
  extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number
  /** Trigger again on every viewport entry. */
  repeat?: boolean
  y?: number
}

export function FadeInOnScroll({
  delay = 0,
  repeat = false,
  y = 24,
  className,
  children,
  ...rest
}: FadeInOnScrollProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: !repeat, margin: '-10% 0px' }}
      transition={{ ...transitionSmooth, delay }}
      {...(rest as object)}
    >
      {children}
    </motion.div>
  )
}
