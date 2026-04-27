import { motion } from 'motion/react'
import type { QuizQuestion } from '@/data/quizzes/dailyQuiz'
import { GlassCard } from '@/components/shared/GlassCard'
import { QuizAnswerButton } from './QuizAnswerButton'
import { QuizExplanation } from './QuizExplanation'

export interface QuizQuestionCardProps {
  question: QuizQuestion
  selectedIndex: number | null
  revealed: boolean
  onSelect: (index: number) => void
  onNext: () => void
  isLast: boolean
}

export function QuizQuestionCard({
  question,
  selectedIndex,
  revealed,
  onSelect,
  onNext,
  isLast,
}: QuizQuestionCardProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard className="flex flex-col gap-6 p-8 md:p-10">
        <header className="flex items-center justify-between gap-4">
          <span className="text-xs uppercase tracking-[0.2em] text-muted">
            {question.category}
          </span>
          <span className="text-xs uppercase tracking-[0.2em] text-blue">
            {question.difficulty}
          </span>
        </header>
        <h2 className="font-display text-2xl md:text-3xl text-white leading-snug">
          {question.question}
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {question.options.map((opt, i) => (
            <QuizAnswerButton
              key={i}
              label={opt}
              index={i}
              correctIndex={question.answerIndex}
              selectedIndex={selectedIndex}
              revealed={revealed}
              onSelect={onSelect}
            />
          ))}
        </div>
        {revealed && (
          <QuizExplanation
            text={question.explanation}
            isCorrect={selectedIndex === question.answerIndex}
            onNext={onNext}
            isLast={isLast}
          />
        )}
      </GlassCard>
    </motion.div>
  )
}
