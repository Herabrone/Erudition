import { useEffect, useMemo, useRef, useState } from 'react'
import { MapPin, Search, X, Loader2, LocateFixed } from 'lucide-react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { searchLocations, resultToUserLocation } from '@/services/geocodingService'
import { useLocationStore } from '@/store/useLocationStore'
import type { LocationResult } from '@/types/location'

export interface LocationModalProps {
  onClose: () => void
}

export function LocationModal({ onClose }: LocationModalProps) {
  const setManualLocation = useLocationStore((s) => s.setManualLocation)
  const requestBrowserLocation = useLocationStore(
    (s) => s.requestBrowserLocation,
  )
  const loading = useLocationStore((s) => s.loading)
  const storeError = useLocationStore((s) => s.error)

  const [query, setQuery] = useState('')
  const [results, setResults] = useState<LocationResult[]>([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Lock body scroll
  useEffect(() => {
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [])

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // ESC to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Debounced search
  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 2) {
      setResults([])
      setSearchError(null)
      setSearching(false)
      return
    }

    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setSearching(true)
      setSearchError(null)
      try {
        const r = await searchLocations(trimmed, controller.signal)
        setResults(r)
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setSearchError('Search failed. Try again.')
        setResults([])
      } finally {
        setSearching(false)
      }
    }, 250)

    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [query])

  const empty = useMemo(
    () => query.trim().length >= 2 && results.length === 0 && !searching,
    [query, results, searching],
  )

  const handlePick = (r: LocationResult) => {
    setManualLocation(resultToUserLocation(r, 'manual'))
    onClose()
  }

  const handleUseMyLocation = async () => {
    try {
      await requestBrowserLocation()
      onClose()
    } catch {
      // store.error already set; surface in UI
    }
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Choose your location"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-8 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'mt-16 sm:mt-24 w-full max-w-lg rounded-3xl overflow-hidden',
          'bg-bg-soft/95 border border-white/10 shadow-glow-purple',
          'backdrop-blur-xl',
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h2 className="font-display font-bold text-lg text-white">
            Choose your location
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="grid place-items-center w-8 h-8 rounded-full text-muted hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={loading}
            className={cn(
              'inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full',
              'bg-erudition-gradient text-white font-medium text-sm',
              'shadow-glow-blue hover:scale-[1.01] active:scale-[0.99] transition-transform',
              'disabled:opacity-60 disabled:pointer-events-none',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg-soft',
            )}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <LocateFixed className="w-4 h-4" />
            )}
            Use my location
          </button>

          {storeError && (
            <p className="text-xs text-magenta">{storeError}</p>
          )}

          <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 focus-within:border-blue focus-within:ring-2 focus-within:ring-blue/30 transition-colors">
            <Search className="w-4 h-4 text-muted" aria-hidden />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a city…"
              className="flex-1 min-w-0 bg-transparent text-sm text-white placeholder:text-muted outline-none"
            />
            {searching && (
              <Loader2 className="w-4 h-4 animate-spin text-muted" />
            )}
          </div>

          <div className="min-h-[40px] max-h-72 overflow-y-auto -mx-1 px-1">
            {searchError && (
              <p className="text-sm text-magenta px-2 py-3">{searchError}</p>
            )}
            {empty && (
              <p className="text-sm text-muted px-2 py-3">
                No matches for "{query.trim()}".
              </p>
            )}
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.04 } },
              }}
              className="flex flex-col gap-1"
            >
              {results.map((r) => (
                <motion.li
                  key={r.id}
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handlePick(r)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left',
                      'hover:bg-white/5 transition-colors',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue',
                    )}
                  >
                    <MapPin className="w-4 h-4 text-blue shrink-0" aria-hidden />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-white truncate">
                        {r.name}
                        {r.admin1 ? (
                          <span className="text-muted">, {r.admin1}</span>
                        ) : null}
                      </div>
                      <div className="text-xs text-muted truncate">
                        {r.country}
                      </div>
                    </div>
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
