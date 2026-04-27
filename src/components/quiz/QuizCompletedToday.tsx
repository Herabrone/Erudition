import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Sparkles } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'

export interface QuizCompletedTodayProps {
  score: number
  total: number
  completedAt: string
}

function formatCountdown(ms: number): string {
  if (ms <= 0) return 'Ready now'
  const totalMin = Math.floor(ms / 60000)
  const h = Math.floor(totalMin / 60)
  const m = totalMin % 60
  if (h > 0) return `${h}h ${m}m`
  return `${m}m`
}

export function QuizCompletedToday({
  score,
  total,
  completedAt,
}: QuizCompletedTodayProps) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  const tomorrow = new Date()
  tomorrow.setHours(24, 0, 0, 0)
  const remaining = tomorrow.getTime() - now

  const completedDate = new Date(completedAt)
  const completedLabel = completedDate.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <GlassCard className="flex flex-col items-center text-center gap-6 p-10">
        <div className="w-12 h-12 rounded-full bg-erudition-gradient flex items-center justify-center shadow-glow-purple">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <h2 className="font-display text-3xl md:text-4xl text-white">
          You've already aced today's quiz.
        </h2>
        <div className="flex flex-col gap-1">
          <div className="font-display text-5xl bg-erudition-gradient bg-clip-text text-transparent">
            {score} / {total}
          </div>
          <span className="text-xs text-muted">
            Completed at {completedLabel}
          </span>
        </div>
        <p className="text-muted max-w-md">
          A new five-question round is waiting at midnight.
        </p>
        <span className="text-sm text-blue">
          Come back in {formatCountdown(remaining)}
        </span>
      </GlassCard>
    </motion.div>
  )
}
