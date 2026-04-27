import { useEffect, useMemo } from 'react'
import { AnimatePresence } from 'motion/react'
import { getDailyQuestions } from '@/data/quizzes/dailyQuiz'
import { useQuizState } from '@/hooks/useQuizState'
import { useQuizPersistence } from '@/hooks/useQuizPersistence'
import { QuizIntro } from './QuizIntro'
import { QuizQuestionCard } from './QuizQuestionCard'
import { QuizProgress } from './QuizProgress'
import { QuizResult } from './QuizResult'
import { QuizCompletedToday } from './QuizCompletedToday'

export function DailyQuiz() {
  const questions = useMemo(() => getDailyQuestions(), [])
  const { state, start, answer, next, currentQuestion, isLast } =
    useQuizState(questions)
  const { completion, markCompleted } = useQuizPersistence()

  useEffect(() => {
    if (state.phase === 'complete' && !completion) {
      markCompleted(state.score, questions.length)
    }
  }, [state.phase, state.score, completion, markCompleted, questions.length])

  if (completion) {
    return (
      <QuizCompletedToday
        score={completion.score}
        total={completion.total}
        completedAt={completion.completedAt}
      />
    )
  }

  if (state.phase === 'idle') {
    return <QuizIntro onStart={start} />
  }

  if (state.phase === 'complete') {
    return (
      <QuizResult
        questions={questions}
        answers={state.answers}
        score={state.score}
        onShare={async () => {
          const shareData = {
            title: 'Erudition Daily Quiz',
            text: `I scored ${state.score}/${questions.length} on today's Erudition daily quiz.`,
            url: window.location.href,
          }
          try {
            if (navigator.share) {
              await navigator.share(shareData)
            } else {
              await navigator.clipboard.writeText(
                `${shareData.text} ${shareData.url}`,
              )
            }
          } catch {
            /* user cancelled or share unsupported — silent */
          }
        }}
      />
    )
  }

  // answering or revealed
  const currentAnswer = state.answers.find((a) => a.qIndex === state.qIndex)
  const selectedIndex = currentAnswer?.optionIndex ?? null
  const revealed = state.phase === 'revealed'

  if (!currentQuestion) return null

  return (
    <div className="flex flex-col gap-6">
      <QuizProgress
        total={questions.length}
        currentIndex={state.qIndex}
        results={state.answers}
      />
      <AnimatePresence mode="wait">
        <QuizQuestionCard
          key={currentQuestion.id}
          question={currentQuestion}
          selectedIndex={selectedIndex}
          revealed={revealed}
          onSelect={answer}
          onNext={next}
          isLast={isLast}
        />
      </AnimatePresence>
    </div>
  )
}
