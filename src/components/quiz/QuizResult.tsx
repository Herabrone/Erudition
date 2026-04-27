import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Check, X, Share2 } from 'lucide-react'
import type { QuizQuestion } from '@/data/quizzes/dailyQuiz'
import type { QuizAnswer } from '@/hooks/useQuizState'
import { GlassCard } from '@/components/shared/GlassCard'
import { GradientButton } from '@/components/shared/GradientButton'

interface Particle {
  id: number
  x: number
  y: number
  rotate: number
  color: string
}

const PARTICLE_COUNT = 36
const COLORS = ['#2BBFFF', '#8A4DFF', '#D946EF', '#ffffff']

function makeParticles(): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
    const angle = (i / PARTICLE_COUNT) * Math.PI * 2 + Math.random() * 0.4
    const dist = 120 + Math.random() * 140
    return {
      id: i,
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      rotate: Math.random() * 360,
      color: COLORS[i % COLORS.length],
    }
  })
}

export interface QuizResultProps {
  questions: QuizQuestion[]
  answers: QuizAnswer[]
  score: number
  onShare: () => void
}

export function QuizResult({
  questions,
  answers,
  score,
  onShare,
}: QuizResultProps) {
  const [reviewOpen, setReviewOpen] = useState(false)
  const particles = useMemo(makeParticles, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-6"
    >
      <GlassCard className="relative overflow-hidden flex flex-col items-center text-center gap-6 p-10 md:p-14">
        {/* Particle burst */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: 0, y: 0, scale: 0.4, opacity: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                scale: [0.4, 1, 0.6],
                opacity: [1, 1, 0],
                rotate: p.rotate,
              }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-2 h-2 rounded-full"
              style={{ background: p.color }}
            />
          ))}
        </div>

        <span className="text-xs uppercase tracking-[0.3em] text-muted">
          Result
        </span>
        <div className="font-display font-bold text-7xl md:text-8xl bg-erudition-gradient bg-clip-text text-transparent">
          {score} / {questions.length}
        </div>
        <p className="text-muted max-w-md">
          {score === questions.length
            ? 'Perfect score. The cosmos approves.'
            : score >= 3
              ? 'Nice work. A little more starlight tomorrow.'
              : "Tomorrow's another night sky."}
        </p>
        <p className="text-sm text-muted/80">
          Come back tomorrow to keep your streak.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <GradientButton size="md" onClick={onShare}>
            <Share2 className="w-4 h-4" /> Share
          </GradientButton>
          <button
            type="button"
            onClick={() => setReviewOpen((v) => !v)}
            className="px-5 py-2 rounded-full text-sm font-medium border border-white/15 bg-white/5 hover:bg-white/10 transition-colors"
          >
            {reviewOpen ? 'Hide review' : 'Review answers'}
          </button>
        </div>
      </GlassCard>

      <AnimatePresence initial={false}>
        {reviewOpen && (
          <motion.div
            key="review"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              {questions.map((q, i) => {
                const a = answers[i]
                const correct = a?.correct ?? false
                return (
                  <GlassCard key={q.id} className="flex flex-col gap-2">
                    <header className="flex items-center justify-between gap-3">
                      <span className="text-xs uppercase tracking-[0.2em] text-muted">
                        Q{i + 1} · {q.category}
                      </span>
                      <span
                        className={[
                          'inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border',
                          correct
                            ? 'border-green-400/30 bg-green-400/10 text-green-200'
                            : 'border-rose-400/30 bg-rose-400/10 text-rose-200',
                        ].join(' ')}
                      >
                        {correct ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <X className="w-3 h-3" />
                        )}
                        {correct ? 'Correct' : 'Wrong'}
                      </span>
                    </header>
                    <div className="font-display text-lg text-white">
                      {q.question}
                    </div>
                    <div className="text-sm text-muted">
                      Answer: <span className="text-white/90">{q.options[q.answerIndex]}</span>
                    </div>
                    <p className="text-sm text-white/70">{q.explanation}</p>
                  </GlassCard>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
