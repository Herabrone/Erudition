import { useEffect, useState } from 'react'
import { MapPin, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/cn'
import { useLocationStore } from '@/store/useLocationStore'
import { LocationModal } from './LocationModal'

/**
 * First-visit floating prompt shown in the corner.
 * Non-blocking: the page is always usable while this is open.
 *
 * Visibility rules:
 * - Hidden if user already has a stored manual/granted/denied location
 *   (anything other than the unknown-permission default fallback state).
 * - Hidden once the user dismisses it for this session (per tab).
 */
export function LocationGate() {
  const permissionStatus = useLocationStore((s) => s.permissionStatus)
  const location = useLocationStore((s) => s.location)
  const requestBrowserLocation = useLocationStore(
    (s) => s.requestBrowserLocation,
  )

  const [dismissed, setDismissed] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Slight mount delay so it doesn't pop in over hero animation.
  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 800)
    return () => window.clearTimeout(t)
  }, [])

  // Show only when:
  //   - permission still 'unknown' (first-time visitor)
  //   - or there's no real user-set location (only the default fallback)
  const isDefaultOnly =
    !location || location.source === 'default'
  const shouldShow =
    !dismissed && mounted && permissionStatus === 'unknown' && isDefaultOnly

  const handleAllow = async () => {
    try {
      await requestBrowserLocation()
      setDismissed(true)
    } catch {
      // Permission denied or failed; keep gate open so user can search manually.
    }
  }

  return (
    <>
      <AnimatePresence>
        {shouldShow && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'fixed bottom-6 right-6 z-30 w-[min(360px,calc(100vw-2rem))]',
              'rounded-2xl border border-white/10 bg-bg-soft/90 backdrop-blur-xl',
              'shadow-glow-purple',
            )}
            role="region"
            aria-label="Set your location"
          >
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => setDismissed(true)}
              className="absolute top-2 right-2 grid place-items-center w-7 h-7 rounded-full text-muted hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-blue text-xs font-medium uppercase tracking-[0.18em]">
                <MapPin className="w-3.5 h-3.5" />
                Tonight, where you are
              </div>
              <h3 className="font-display font-bold text-lg text-white leading-tight">
                Show me the sky over my city.
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Erudition uses your location to show what's overhead right now.
                You can also pick a city instead.
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                <button
                  type="button"
                  onClick={handleAllow}
                  className={cn(
                    'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full',
                    'bg-erudition-gradient text-white text-sm font-medium',
                    'shadow-glow-blue hover:scale-[1.01] active:scale-[0.99] transition-transform',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg-soft',
                  )}
                >
                  Use my location
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className={cn(
                    'inline-flex items-center justify-center px-4 py-2 rounded-full',
                    'bg-white/5 border border-white/10 text-sm text-white',
                    'hover:bg-white/10 hover:border-blue/40 transition-colors',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue',
                  )}
                >
                  Pick a city
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modalOpen && (
          <LocationModal
            onClose={() => {
              setModalOpen(false)
              setDismissed(true)
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}
