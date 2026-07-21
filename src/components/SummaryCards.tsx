import { formatCurrency } from '../lib/format'

interface Props {
  total: number
  count: number
  average: number
  periodLabel: string
}

export function SummaryCards({ total, count, average, periodLabel }: Props) {
  const cards = [
    { label: 'Total del periodo', value: formatCurrency(total), accent: true },
    { label: 'Nº de gastos', value: String(count) },
    { label: 'Promedio por gasto', value: formatCurrency(average) },
  ]

  return (
    <div>
      <p className="mb-2 text-sm capitalize text-slate-500">{periodLabel}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`rounded-2xl border p-4 shadow-sm ${
              c.accent
                ? 'border-slate-800 bg-slate-800 text-white'
                : 'border-slate-200 bg-white text-slate-800'
            }`}
          >
            <p
              className={`text-xs font-medium ${
                c.accent ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {c.label}
            </p>
            <p className="mt-1 text-2xl font-semibold">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
