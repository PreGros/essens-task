import type { Question, QuestionId } from '../types'

// Najde český popisek hodnoty v definici otázek
export function optionLabel(questions: Question[], id: QuestionId, value: string): string {
  const question = questions.find((q) => q.id === id)
  return question?.options.find((o) => o.value === value)?.label ?? value
}

const priceFormatters = new Map<string, Intl.NumberFormat>()

export function formatPrice(price: number, currency: string): string {
  let formatter = priceFormatters.get(currency)
  if (!formatter) {
    formatter = new Intl.NumberFormat('cs-CZ', { style: 'currency', currency })
    priceFormatters.set(currency, formatter)
  }
  return formatter.format(price)
}