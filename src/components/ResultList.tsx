import { useEffect, useRef } from 'react'
import type { Product, Question } from '../types'
import { optionLabel } from '../lib/labels'
import { ProductCard } from './ProductCard'

interface Props {
  products: Product[]
  questions: Question[]
  isExactMatch: boolean
  onBack: () => void
  onRestart: () => void
}

// 1 vůni, 2–4 vůně, 5+ vůní
function perfumeWord(count: number): string {
  if (count === 1) return 'vůni'
  if (count >= 2 && count <= 4) return 'vůně'
  return 'vůní'
}

export function ResultList({ products, questions, isExactMatch, onBack, onRestart }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  const tagsFor = (p: Product) => [
    ...p.scentTypes.map((s) => optionLabel(questions, 'scentTypes', s)),
    optionLabel(questions, 'intensity', p.intensity),
  ]

  return (
    <section aria-labelledby="results-title">
      <div className="text-center">
        <h2 id="results-title" ref={headingRef} tabIndex={-1} className="text-3xl font-bold text-brand outline-none">
          Doporučujeme vám
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-neutral-600">
          {products.length === 0
            ? 'Bohužel jsme nenašli žádný parfém. Zkuste prosím upravit odpovědi.'
            : isExactMatch
              ? `Podle vašich odpovědí jsme vybrali ${products.length} ${perfumeWord(products.length)}.`
              : 'Přesnou shodu jsme nenašli, tyto vůně jsou vašim preferencím nejblíže.'}
        </p>
      </div>

      {products.length > 0 && (
        <ul className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(240px,320px))] justify-center gap-6">
          {products.map((product, index) => (
            <li key={product.id}>
              <ProductCard product={product} tags={tagsFor(product)} highlight={isExactMatch && index === 0 && products.length > 1} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 flex flex-col-reverse items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className="border border-brand px-6 py-3 font-medium text-brand hover:bg-light-blue"
        >
          Upravit odpovědi
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="bg-brand px-8 py-3 font-medium text-white hover:bg-brand-hover"
        >
          Začít znovu
        </button>
      </div>
    </section>
  )
}