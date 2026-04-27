import { motion } from 'motion/react'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface QuizAnswerButtonProps {
  label: string
  index: number
  correctIndex: number
  selectedIndex: number | null
  /** Reveals correctness once an answer has been chosen. */
  revealed: boolean
  onSelect: (index: number) => void
}

export function QuizAnswerButton({
  label,
  index,
  correctIndex,
  selectedIndex,
  revealed,
  onSelect,
}: QuizAnswerButtonProps) {
  const isSelected = selectedIndex === index
  const isCorrect = index === correctIndex
  const showCorrect = revealed && isCorrect
  const showWrong = revealed && isSelected && !isCorrect

  return (
    <motion.button
      type="button"
      onClick={() => !revealed && onSelect(index)}
      disabled={revealed}
      animate={
        showCorrect
          ? {
              boxShadow: [
                '0 0 0 0 rgba(74,222,128,0)',
                '0 0 0 8px rgba(74,222,128,0.25)',
                '0 0 0 0 rgba(74,222,128,0)',
              ],
            }
          : isSelected && revealed
            ? { scale: [1, 0.96, 1] }
            : {}
      }
      transition={{ duration: 0.6, repeat: showCorrect ? 1 : 0 }}
      className={cn(
        'relative text-left p-5 rounded-2xl border transition-all',
        'bg-white/[0.03] border-white/10',
        !revealed && 'hover:bg-white/[0.06] hover:border-blue/40 cursor-pointer',
        showCorrect && 'border-green-400/60 bg-green-400/10',
        showWrong && 'border-rose-400/60 bg-rose-400/10',
        revealed && !isSelected && !isCorrect && 'opacity-50',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-base text-white">{label}</span>
        {showCorrect && (
          <span className="flex-none w-6 h-6 rounded-full bg-green-400/20 text-green-300 inline-flex items-center justify-center">
            <Check className="w-4 h-4" />
          </span>
        )}
        {showWrong && (
          <span className="flex-none w-6 h-6 rounded-full bg-rose-400/20 text-rose-300 inline-flex items-center justify-center">
            <X className="w-4 h-4" />
          </span>
        )}
      </div>
    </motion.button>
  )
}
