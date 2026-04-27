import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { ErrorBoundary } from 'react-error-boundary'
import { StarField, type PointerTarget } from './StarField'
import { Nebula } from './Nebula'
import { usePrefersReducedMotion } from '@/lib/reduced-motion'
import { cn } from '@/lib/cn'

function CssStarFallback() {
  // Pure-CSS fallback when WebGL fails or is unavailable.
  return (
    <div
      aria-hidden
      className={cn(
        'absolute inset-0',
        'bg-[radial-gradient(ellipse_at_center,#0B0E17_0%,#05060A_60%)]',
      )}
      style={{
        boxShadow: [
          'inset 0 0 200px 20px rgba(43,191,255,0.08)',
          'inset 0 0 400px 80px rgba(138,77,255,0.06)',
        ].join(','),
      }}
    >
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 12% 18%, #fff 0%, transparent 100%),' +
            'radial-gradient(1px 1px at 27% 63%, #fff 0%, transparent 100%),' +
            'radial-gradient(1.5px 1.5px at 51% 22%, #fff 0%, transparent 100%),' +
            'radial-gradient(1px 1px at 68% 81%, #fff 0%, transparent 100%),' +
            'radial-gradient(1px 1px at 84% 35%, #fff 0%, transparent 100%),' +
            'radial-gradient(1.5px 1.5px at 39% 88%, #fff 0%, transparent 100%),' +
            'radial-gradient(1px 1px at 92% 12%, #fff 0%, transparent 100%),' +
            'radial-gradient(1px 1px at 7% 76%, #fff 0%, transparent 100%)',
        }}
      />
    </div>
  )
}

function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(max-width: 767px)').matches
  })
  useEffect(() => {
    const mql = window.matchMedia('(max-width: 767px)')
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])
  return isMobile
}

export function StarFieldBackground() {
  const reduced = usePrefersReducedMotion()
  const isMobile = useIsMobile()

  const pointer = useRef<PointerTarget>({ x: 0, y: 0 })

  useEffect(() => {
    if (reduced) return
    const onMove = (e: PointerEvent) => {
      const w = window.innerWidth
      const h = window.innerHeight
      pointer.current.x = (e.clientX / w) * 2 - 1
      pointer.current.y = -((e.clientY / h) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced])

  const counts = useMemo(
    () => ({
      inner: isMobile ? 400 : 800,
      outer: isMobile ? 2500 : 5000,
    }),
    [isMobile],
  )

  const enableBloom = !isMobile

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <ErrorBoundary FallbackComponent={CssStarFallback}>
        <Suspense fallback={<CssStarFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop="always"
            camera={{ position: [0, 0, 1], fov: 75, near: 0.1, far: 1000 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
          >
            <StarField
              pointer={pointer}
              innerCount={counts.inner}
              outerCount={counts.outer}
              staticMode={reduced}
            />
            <Nebula />
            {enableBloom && (
              <EffectComposer>
                <Bloom
                  intensity={0.6}
                  luminanceThreshold={0.4}
                  luminanceSmoothing={0.2}
                  mipmapBlur
                />
              </EffectComposer>
            )}
          </Canvas>
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}
