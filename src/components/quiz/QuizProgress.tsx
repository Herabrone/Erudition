import { motion } from 'motion/react'

export interface QuizProgressProps {
  total: number
  currentIndex: number
  /** Per-question correctness so dots can render check/x. */
  results: Array<{ correct: boolean }>
}

export function QuizProgress({
  total,
  currentIndex,
  results,
}: QuizProgressProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, i) => {
        const result = results[i]
        const isCurrent = i === currentIndex
        const isPast = i < currentIndex
        const isCorrect = result?.correct
        return (
          <motion.div
            key={i}
            animate={{
              scale: isCurrent ? 1.4 : 1,
            }}
            transition={{ type: 'spring', stiffness: 250, damping: 22 }}
            className={[
              'w-2.5 h-2.5 rounded-full transition-colors',
              isCurrent
                ? 'bg-erudition-gradient'
                : isPast
                  ? isCorrect
                    ? 'bg-green-400'
                    : 'bg-rose-400'
                  : 'bg-white/15',
            ].join(' ')}
          />
        )
      })}
    </div>
  )
}
