import { motion } from 'motion/react'
import { Sparkles } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { GradientButton } from '@/components/shared/GradientButton'

export interface QuizIntroProps {
  onStart: () => void
}

export function QuizIntro({ onStart }: QuizIntroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <GlassCard className="flex flex-col items-center text-center gap-6 p-10">
        <div className="w-12 h-12 rounded-full bg-erudition-gradient flex items-center justify-center shadow-glow-purple">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-3xl md:text-4xl text-white">
            Today's Daily Quiz
          </h2>
          <p className="text-muted max-w-md">
            Five questions. No timers, no pressure. We'll show the answer and a
            short explanation after each one.
          </p>
        </div>
        <GradientButton size="lg" onClick={onStart}>
          Start
        </GradientButton>
      </GlassCard>
    </motion.div>
  )
}
