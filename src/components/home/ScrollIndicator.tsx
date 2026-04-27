import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { usePrefersReducedMotion } from '@/lib/reduced-motion'

export function ScrollIndicator() {
  const reduced = usePrefersReducedMotion()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs text-muted z-20"
      animate={{ opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.3 }}
    >
      <span className="uppercase tracking-[0.25em]">Scroll</span>
      <motion.div
        animate={
          reduced ? undefined : { y: [0, 6, 0] }
        }
        transition={{
          repeat: Infinity,
          duration: 1.6,
          ease: 'easeInOut',
        }}
      >
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </motion.div>
  )
}
