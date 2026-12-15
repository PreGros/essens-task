import { useMemo } from 'react'
import type { Product, Question } from '../types'
import { useQuiz } from '../hooks/useQuiz'
import { matchesScent, recommend } from '../lib/recommend'
import { toAnswers } from '../lib/answers'
import { IntroScreen } from './IntroScreen'
import { QuizStep } from './QuizStep'
import { ResultList } from './ResultList'

interface Props {
  products: Product[]
  questions: Question[]
}

export function PerfumeAdvisor({ products, questions }: Props) {
  const quiz = useQuiz(questions)

  const { results, isExactMatch } = useMemo(() => {
    if (quiz.screen !== 'results') return { results: [], isExactMatch: false }
    const answers = toAnswers(quiz.selections)
    const results = recommend(products, answers)
    return { results, isExactMatch: results.length > 0 && matchesScent(results[0], answers) }
  }, [quiz.screen, quiz.selections, products])

  // Kvíz je úzký kvůli čitelnosti, výsledky potřebují místo pro až 3 karty vedle sebe.
  const width = quiz.screen === 'results' ? 'max-w-5xl' : 'max-w-2xl'

  return (
    <div className={`mx-auto w-full ${width}`}>
      {quiz.screen === 'intro' && <IntroScreen onStart={quiz.start} />}

      {quiz.screen === 'quiz' && (
        <QuizStep
          key={quiz.question.id}
          question={quiz.question}
          step={quiz.step}
          total={quiz.total}
          selected={quiz.selected}
          canContinue={quiz.canContinue}
          onChange={quiz.select}
          onNext={quiz.next}
          onBack={quiz.back}
        />
      )}

      {quiz.screen === 'results' && (
        <ResultList
          products={results}
          questions={questions}
          isExactMatch={isExactMatch}
          onBack={quiz.back}
          onRestart={quiz.restart}
        />
      )}
    </div>
  )
}