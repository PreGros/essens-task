interface Props {
  onStart: () => void
}

export function IntroScreen({ onStart }: Props) {
  return (
    <section className="text-center" aria-labelledby="intro-title">
      <h1 id="intro-title" className="text-3xl font-semibold sm:text-4xl">
        Najděte svůj parfém
      </h1>
      <p className="mx-auto mt-4 max-w-md text-neutral-600">
        Odpovězte na 4 krátké otázky a doporučíme vám vůně, které vám budou sedět.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-8 rounded-full bg-neutral-900 px-8 py-3 font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        Začít výběr
      </button>
    </section>
  )
}