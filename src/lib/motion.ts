import type { Transition, Variants } from 'motion/react'

export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const transitionFast: Transition = {
  duration: 0.35,
  ease: easeOutExpo,
}

export const transitionSmooth: Transition = {
  duration: 0.7,
  ease: easeOutExpo,
}

export const springSmooth: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 20,
  mass: 1,
}

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: transitionSmooth },
}

export const staggerContainer = (
  staggerChildren = 0.06,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
})
