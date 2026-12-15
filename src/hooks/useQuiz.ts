import { useReducer } from 'react'
import type { Question, QuestionId } from '../types'

export type Selections = Partial<Record<QuestionId, string[]>>
export type Screen = 'intro' | 'quiz' | 'results'

interface State {
  screen: Screen
  step: number
  questionIds: QuestionId[]
  selections: Selections
}

type Action =
  | { type: 'start' }
  | { type: 'select'; values: string[] }
  | { type: 'next' }
  | { type: 'back' }
  | { type: 'restart' }

function init(questionIds: QuestionId[]): State {
  return { screen: 'intro', step: 0, questionIds, selections: {} }
}

function reducer(state: State, action: Action): State {
  const currentId = state.questionIds[state.step]

  switch (action.type) {
    case 'start':
      return { ...state, screen: 'quiz', step: 0 }

    case 'select':
      return { ...state, selections: { ...state.selections, [currentId]: action.values } }

    case 'next': {
      const hasAnswer = (state.selections[currentId] ?? []).length > 0
      if (!hasAnswer) return state
      const isLast = state.step === state.questionIds.length - 1
      return isLast ? { ...state, screen: 'results' } : { ...state, step: state.step + 1 }
    }

    case 'back':
      if (state.screen === 'results') return { ...state, screen: 'quiz' }
      return state.step > 0 ? { ...state, step: state.step - 1 } : { ...state, screen: 'intro' }

    case 'restart':
      return init(state.questionIds)
  }
}

export function useQuiz(questions: Question[]) {
  const [state, dispatch] = useReducer(reducer, questions.map((q) => q.id), init)

  const question = questions[state.step]
  const selected = state.selections[question.id] ?? []

  return {
    screen: state.screen,
    step: state.step,
    total: questions.length,
    question,
    selected,
    selections: state.selections,
    canContinue: selected.length > 0,
    start: () => dispatch({ type: 'start' }),
    select: (values: string[]) => dispatch({ type: 'select', values }),
    next: () => dispatch({ type: 'next' }),
    back: () => dispatch({ type: 'back' }),
    restart: () => dispatch({ type: 'restart' }),
  }
}