interface Props {
  current: number // 1-based
  total: number
}

export function ProgressBar({ current, total }: Props) {
  const percent = Math.round((current / total) * 100)
  return (
    <div>
      <p className="text-sm text-neutral-600">
        Otázka {current} z {total}
      </p>
      <div
        role="progressbar"
        aria-label="Průběh výběru"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200"
      >
        <div className="h-full bg-neutral-900 transition-all" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}