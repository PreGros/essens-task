import type { Answers, Intensity, Occasion, ScentType } from '../types'
import type { Selections } from '../hooks/useQuiz'

// Převod obecných odpovědí z UI (pole stringů) na typované Answers
// Hodnoty pocházejí z questions.json, proto je přetypování bezpečné
export function toAnswers(s: Selections): Answers {
  return {
    gender: s.gender?.[0] as Answers['gender'],
    scentTypes: s.scentTypes as ScentType[] | undefined,
    occasion: s.occasion?.[0] as Occasion | undefined,
    intensity: s.intensity?.[0] as Intensity | undefined,
  }
}