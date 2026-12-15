import { useMemo } from 'react'
import type { Product, Question } from '../types'
import { useQuiz } from '../hooks/useQuiz'
import { recommend } from '../lib/recommend'
import { toAnswers } from '../lib/answers'
import { IntroScreen } from './IntroScreen'
import { QuizStep } from './QuizStep'

interface Props {
  products: Product[]
  questions: Question[]
}

export function PerfumeAdvisor({ products, questions }: Props) {
  const quiz = useQuiz(questions)

  const results = useMemo(
    () => (quiz.screen === 'results' ? recommend(products, toAnswers(quiz.selections)) : []),
    [quiz.screen, quiz.selections, products],
  )

  return (
    <div className="mx-auto w-full max-w-2xl">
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
        // Dočasný bare výpis
        <section aria-labelledby="results-title">
          <h2 id="results-title" className="text-2xl font-semibold">Doporučujeme vám</h2>
          <ul className="mt-4 list-disc pl-6">
            {results.map((p) => (
              <li key={p.id}>{p.name} – {p.price} €</li>
            ))}
          </ul>
          <button type="button" onClick={quiz.restart} className="mt-6 underline">
            Začít znovu
          </button>
        </section>
      )}
    </div>
  )
}