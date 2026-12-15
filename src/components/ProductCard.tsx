import { useState } from 'react'
import type { Product } from '../types'
import { formatPrice } from '../lib/labels'

interface Props {
  product: Product
  tags: string[]
  highlight?: boolean
}

export function ProductCard({ product, tags, highlight = false }: Props) {
  const [imageFailed, setImageFailed] = useState(false)
  const titleId = `product-${product.id}`

  return (
    <article
      aria-labelledby={titleId}
      className="flex h-full flex-col border border-darker-blue/40 bg-white text-center"
    >
      <h3 id={titleId} className="px-5 pt-5 font-bold text-brand">
        {product.name}
      </h3>

      <div className="relative mt-3 aspect-[4/3]">
        {highlight && (
          <span className="absolute top-0 left-0 bg-highlight py-1 pr-5 pl-3 text-xs font-bold tracking-wide text-white uppercase [clip-path:polygon(0_0,100%_0,calc(100%-10px)_100%,0_100%)]">
            Nejlepší shoda
          </span>
        )}

        {imageFailed ? (
          <div className="grid h-full place-items-center text-darker-blue" aria-hidden="true">
            <svg viewBox="0 0 64 64" className="h-20 w-20" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="26" y="6" width="12" height="8" rx="1" />
              <path d="M28 14v6M36 14v6" />
              <rect x="16" y="20" width="32" height="38" rx="6" />
            </svg>
          </div>
        ) : (
          <img
            src={product.image}
            alt={`Flakon parfému ${product.name}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-contain p-4"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5">
        <ul className="mt-3 flex flex-wrap justify-center gap-1.5" aria-label="Vlastnosti vůně">
          {tags.map((tag) => (
            <li key={tag} className="bg-light-blue px-2.5 py-0.5 text-xs text-brand">
              {tag}
            </li>
          ))}
        </ul>

        <p className="mt-3 flex-1 text-sm text-neutral-600">{product.description}</p>

        <p className="mt-4 text-xl font-bold text-brand">{formatPrice(product.price, product.currency)}</p>
      </div>
    </article>
  )
}