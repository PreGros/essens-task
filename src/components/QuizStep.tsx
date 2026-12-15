import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Question } from '../types'
import { ProgressBar } from './ProgressBar'

interface Props {
  question: Question
  step: number
  total: number
  selected: string[]
  canContinue: boolean
  onChange: (values: string[]) => void
  onNext: () => void
  onBack: () => void
}

export function QuizStep({ question, step, total, selected, canContinue, onChange, onNext, onBack }: Props) {
  const [showError, setShowError] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const errorId = `${question.id}-error`

  // Při zobrazení otázky přesunout fokus na nadpis
  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  function toggle(value: string) {
    setShowError(false)
    if (!question.multiple) {
      onChange([value])
      return
    }
    onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value])
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!canContinue) {
      setShowError(true)
      return
    }
    onNext()
  }

  const isLast = step === total - 1

  return (
    <form onSubmit={handleSubmit} noValidate>
      <ProgressBar current={step + 1} total={total} />

      <fieldset className="mt-8" aria-describedby={showError ? errorId : undefined}>
        <legend className="contents">
          <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold outline-none">
            {question.title}
          </h2>
        </legend>
        {question.multiple && (
          <p className="mt-1 text-sm text-neutral-600">Můžete vybrat více možností.</p>
        )}

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {question.options.map((option) => {
            const checked = selected.includes(option.value)
            return (
              <label
                key={option.value}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition has-focus-visible:outline-2 has-focus-visible:outline-neutral-900 ${
                  checked ? 'border-neutral-900 bg-white shadow-sm' : 'border-neutral-300 bg-white/60 hover:border-neutral-500'
                }`}
              >
                <input
                  type={question.multiple ? 'checkbox' : 'radio'}
                  name={question.id}
                  value={option.value}
                  checked={checked}
                  onChange={() => toggle(option.value)}
                  className="mt-1 accent-neutral-900"
                />
                <span>
                  <span className="block font-medium">{option.label}</span>
                  {option.hint && <span className="block text-sm text-neutral-600">{option.hint}</span>}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {showError && (
        <p id={errorId} role="alert" className="mt-4 text-sm font-medium text-red-700">
          Vyberte prosím alespoň jednu možnost.
        </p>
      )}

      <div className="mt-8 flex justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full px-6 py-3 font-medium text-neutral-700 hover:bg-neutral-200"
        >
          Zpět
        </button>
        <button
          type="submit"
          className="rounded-full bg-neutral-900 px-8 py-3 font-medium text-white hover:bg-neutral-700"
        >
          {isLast ? 'Zobrazit doporučení' : 'Pokračovat'}
        </button>
      </div>
    </form>
  )
}