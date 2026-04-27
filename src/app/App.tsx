import { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { LenisProvider } from './providers/LenisProvider'
import { MotionConfigProvider } from './providers/MotionConfigProvider'
import { StarFieldBackground } from '@/components/background/StarFieldBackground'
import { bootstrapLocation } from '@/store/useLocationStore'
import { router } from './routes'

export function App() {
  useEffect(() => bootstrapLocation(), [])

  return (
    <MotionConfigProvider>
      <LenisProvider>
        <StarFieldBackground />
        <RouterProvider router={router} />
      </LenisProvider>
    </MotionConfigProvider>
  )
}
