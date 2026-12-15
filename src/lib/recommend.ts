import type { Answers, Intensity, Product } from '../types'

const INTENSITY_ORDER: Intensity[] = ['light', 'medium', 'strong']

export const WEIGHTS = {
  scent: 3,
  occasion: 2,
  intensityExact: 2,
  intensityNear: 1,
} as const

const MIN_RELATIVE_SCORE = 0.6

function matchesGender(product: Product, gender: Answers['gender']): boolean {
  if (!gender || gender === 'any') return true
  return product.gender === gender || product.gender === 'unisex'
}

export function scoreProduct(product: Product, answers: Answers): number {
  let score = 0

  const wanted = answers.scentTypes ?? []
  const scentMatches = product.scentTypes.filter((s) => wanted.includes(s)).length
  score += scentMatches * WEIGHTS.scent

  if (answers.occasion && product.occasions.includes(answers.occasion)) {
    score += WEIGHTS.occasion
  }

  if (answers.intensity) {
    const diff = Math.abs(
      INTENSITY_ORDER.indexOf(answers.intensity) - INTENSITY_ORDER.indexOf(product.intensity),
    )
    if (diff === 0) score += WEIGHTS.intensityExact
    else if (diff === 1) score += WEIGHTS.intensityNear
  }

  return score
}

export function recommend(products: Product[], answers: Answers, limit = 3): Product[] {
  const ranked = products
    .filter((p) => matchesGender(p, answers.gender))
    .map((product) => ({ product, score: scoreProduct(product, answers) }))
    .sort((a, b) => b.score - a.score)

  if (ranked.length === 0) return []

  const best = ranked[0].score
  return ranked
    .filter((r) => r.score >= best * MIN_RELATIVE_SCORE)
    .slice(0, limit)
    .map((r) => r.product)
}

export function matchesScent(product: Product, answers: Answers): boolean {
  const wanted = answers.scentTypes ?? []
  return product.scentTypes.some((s) => wanted.includes(s))
}