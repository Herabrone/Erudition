import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

export interface QuizExplanationProps {
  text: string
  isCorrect: boolean
  onNext: () => void
  isLast: boolean
  /** Auto-advance delay in ms. */
  autoAdvanceMs?: number
}

const AUTO_ADVANCE_DEFAULT = 2200

export function QuizExplanation({
  text,
  isCorrect,
  onNext,
  isLast,
  autoAdvanceMs = AUTO_ADVANCE_DEFAULT,
}: QuizExplanationProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const elapsed = now - start
      const ratio = Math.min(1, elapsed / autoAdvanceMs)
      setProgress(ratio)
      if (ratio < 1) raf = requestAnimationFrame(tick)
      else onNext()
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [autoAdvanceMs, onNext])

  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-4 pt-2"
    >
      <div
        className={[
          'rounded-xl border p-4 text-sm leading-relaxed',
          isCorrect
            ? 'border-green-400/30 bg-green-400/5 text-green-100'
            : 'border-rose-400/30 bg-rose-400/5 text-rose-100',
        ].join(' ')}
      >
        <span className="font-display font-bold mr-1">
          {isCorrect ? 'Correct.' : 'Not quite.'}
        </span>
        <span className="text-white/85">{text}</span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-erudition-gradient"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-white/15 bg-white/5 hover:bg-white/10 hover:border-blue/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue"
        >
          {isLast ? 'See result' : 'Next'} <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  )
}
