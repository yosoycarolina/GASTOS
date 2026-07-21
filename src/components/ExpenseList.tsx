import { CATEGORY_COLORS, type Expense } from '../lib/types'
import { formatCurrency, formatDate } from '../lib/format'

interface Props {
  expenses: Expense[]
  onRemove: (id: string) => void
}

export function ExpenseList({ expenses, onRemove }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-800">Movimientos</h2>
      {expenses.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-400">
          No hay gastos en este periodo. ¡Agrega el primero!
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {expenses.map((e) => (
            <li key={e.id} className="flex items-center gap-3 py-3">
              <span
                className="inline-block h-9 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[e.category] }}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-slate-800">
                  {e.description}
                </p>
                <p className="text-xs text-slate-400">
                  {e.category} · {formatDate(e.date)}
                </p>
              </div>
              <span className="font-semibold text-slate-800">
                {formatCurrency(e.amount)}
              </span>
              <button
                onClick={() => onRemove(e.id)}
                aria-label={`Eliminar ${e.description}`}
                className="rounded-md p-1.5 text-slate-300 transition hover:bg-red-50 hover:text-red-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
