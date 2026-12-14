export type ScentType =
  | 'floral' | 'fruity' | 'oriental' | 'woody' | 'citrus'
  | 'chypre' | 'gourmand' | 'green' | 'fougere'
export type Intensity = 'light' | 'medium' | 'strong'
export type Occasion = 'daily' | 'work' | 'evening' | 'special'
export type Gender = 'women' | 'men' | 'unisex'

export interface Product {
  id: string
  name: string
  gender: Gender
  price: number
  currency: string
  scentTypes: ScentType[]
  intensity: Intensity
  occasions: Occasion[]
  description: string
  image: string
}

export interface Answers {
  gender?: 'women' | 'men' | 'any'
  scentTypes?: ScentType[]
  occasion?: Occasion
  intensity?: Intensity
}

export type QuestionId = keyof Answers

export interface QuestionOption {
  value: string
  label: string
  hint?: string
}

export interface Question {
  id: QuestionId
  title: string
  multiple: boolean
  options: QuestionOption[]
}