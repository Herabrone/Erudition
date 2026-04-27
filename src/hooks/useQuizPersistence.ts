import { useCallback, useEffect, useState } from 'react'
import { storageService } from '@/services/storageService'
import { todayKey } from '@/data/quizzes/dailyQuiz'

export interface QuizCompletion {
  completed: true
  score: number
  total: number
  completedAt: string
}

function key(date: Date = new Date()): string {
  return `erudition.quiz.${todayKey(date)}`
}

export function useQuizPersistence() {
  const [completion, setCompletion] = useState<QuizCompletion | null>(() =>
    storageService.get<QuizCompletion>(key()),
  )

  useEffect(() => {
    setCompletion(storageService.get<QuizCompletion>(key()))
  }, [])

  const markCompleted = useCallback((score: number, total: number) => {
    const value: QuizCompletion = {
      completed: true,
      score,
      total,
      completedAt: new Date().toISOString(),
    }
    storageService.set(key(), value)
    setCompletion(value)
  }, [])

  const clearToday = useCallback(() => {
    storageService.remove(key())
    setCompletion(null)
  }, [])

  return { completion, markCompleted, clearToday }
}
