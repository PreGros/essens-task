import { describe, it, expect } from 'vitest'
import { recommend, scoreProduct } from './recommend'
import type { Product } from '../types'

// test factory
const make = (p: Partial<Product> & { id: string }): Product => ({
  name: p.id,
  gender: 'women',
  price: 10,
  currency: 'EUR',
  scentTypes: ['floral'],
  intensity: 'medium',
  occasions: ['daily'],
  description: '',
  image: '',
  ...p,
})

describe('recommend', () => {
  it('vrátí nejvýše 3 produkty', () => {
    const products = Array.from({ length: 10 }, (_, i) => make({ id: `p${i}` }))
    expect(recommend(products, { scentTypes: ['floral'] })).toHaveLength(3)
  })

  it('filtruje podle pohlaví, unisex projde', () => {
    const products = [
      make({ id: 'w', gender: 'women' }),
      make({ id: 'm', gender: 'men' }),
      make({ id: 'u', gender: 'unisex' }),
    ]
    const ids = recommend(products, { gender: 'men' }).map((p) => p.id)
    expect(ids).toEqual(expect.arrayContaining(['m', 'u']))
    expect(ids).not.toContain('w')
  })

  it('nejlepší shoda je první', () => {
    const products = [
      make({ id: 'heavy', scentTypes: ['oriental'], intensity: 'strong', occasions: ['evening'] }),
      make({ id: 'fresh', scentTypes: ['citrus'], intensity: 'light', occasions: ['work'] }),
    ]
    const result = recommend(products, { scentTypes: ['citrus'], intensity: 'light', occasion: 'work' })
    expect(result[0].id).toBe('fresh')
  })

  it('sousední intenzita dá částečné body', () => {
    const p = make({ id: 'x', scentTypes: [], occasions: [], intensity: 'medium' })
    expect(scoreProduct(p, { intensity: 'light' })).toBe(1)
    expect(scoreProduct(p, { intensity: 'medium' })).toBe(2)
    expect(scoreProduct(p, { intensity: 'strong' })).toBe(1)
  })
})