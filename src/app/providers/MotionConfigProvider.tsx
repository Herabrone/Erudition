import { MotionConfig } from 'motion/react'

export interface MotionConfigProviderProps {
  children: React.ReactNode
}

export function MotionConfigProvider({ children }: MotionConfigProviderProps) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </MotionConfig>
  )
}
