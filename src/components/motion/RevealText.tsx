import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/lib/reduced-motion'
import { staggerContainer, fadeUpVariants } from '@/lib/motion'

export interface RevealTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string
  /** Animate by characters instead of words. */
  perChar?: boolean
  /** Delay between children (seconds). */
  stagger?: number
  /** Trigger again every time element re-enters viewport. */
  repeat?: boolean
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

export function RevealText({
  text,
  perChar = false,
  stagger = 0.04,
  repeat = false,
  as = 'span',
  className,
  ...rest
}: RevealTextProps) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    const Tag = as as React.ElementType
    return (
      <Tag className={cn(className)} {...(rest as object)}>
        {text}
      </Tag>
    )
  }

  const tokens = perChar ? Array.from(text) : text.split(/(\s+)/)
  const MotionTag = motion[as] as React.ElementType

  return (
    <MotionTag
      className={cn('inline-block', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: !repeat, margin: '-10% 0px' }}
      variants={staggerContainer(stagger)}
      {...(rest as object)}
    >
      {tokens.map((token, i) =>
        /^\s+$/.test(token) ? (
          <span key={i}>{token}</span>
        ) : (
          <span
            key={i}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              variants={fadeUpVariants}
              className="inline-block will-change-transform"
            >
              {token}
            </motion.span>
          </span>
        ),
      )}
    </MotionTag>
  )
}
