import { useReducer } from 'react'
import type { QuizQuestion } from '@/data/quizzes/dailyQuiz'

export type QuizPhase = 'idle' | 'answering' | 'revealed' | 'complete'

export interface QuizAnswer {
  qIndex: number
  optionIndex: number
  correct: boolean
}

export interface QuizState {
  phase: QuizPhase
  qIndex: number
  score: number
  answers: QuizAnswer[]
}

type Action =
  | { type: 'START' }
  | { type: 'ANSWER'; optionIndex: number; correctIndex: number }
  | { type: 'NEXT'; total: number }
  | { type: 'RESET' }

const initialState: QuizState = {
  phase: 'idle',
  qIndex: 0,
  score: 0,
  answers: [],
}

function reducer(state: QuizState, action: Action): QuizState {
  switch (action.type) {
    case 'START':
      return { ...initialState, phase: 'answering' }
    case 'ANSWER': {
      if (state.phase !== 'answering') return state
      const correct = action.optionIndex === action.correctIndex
      return {
        ...state,
        phase: 'revealed',
        score: state.score + (correct ? 1 : 0),
        answers: [
          ...state.answers,
          {
            qIndex: state.qIndex,
            optionIndex: action.optionIndex,
            correct,
          },
        ],
      }
    }
    case 'NEXT': {
      if (state.phase !== 'revealed') return state
      const nextIdx = state.qIndex + 1
      if (nextIdx >= action.total) {
        return { ...state, phase: 'complete' }
      }
      return { ...state, phase: 'answering', qIndex: nextIdx }
    }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

export function useQuizState(questions: QuizQuestion[]) {
  const [state, dispatch] = useReducer(reducer, initialState)

  return {
    state,
    start: () => dispatch({ type: 'START' }),
    answer: (optionIndex: number) =>
      dispatch({
        type: 'ANSWER',
        optionIndex,
        correctIndex: questions[state.qIndex]?.answerIndex ?? 0,
      }),
    next: () => dispatch({ type: 'NEXT', total: questions.length }),
    reset: () => dispatch({ type: 'RESET' }),
    currentQuestion: questions[state.qIndex],
    isLast: state.qIndex >= questions.length - 1,
  }
}
