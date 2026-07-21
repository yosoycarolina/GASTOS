import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { CATEGORY_COLORS, type Category, type Expense } from '../lib/types'
import { formatCurrency } from '../lib/format'

interface Props {
  expenses: Expense[]
}

export function CategoryChart({ expenses }: Props) {
  const totals = new Map<Category, number>()
  for (const e of expenses) {
    totals.set(e.category, (totals.get(e.category) ?? 0) + e.amount)
  }

  const data = Array.from(totals.entries())
    .map(([category, value]) => ({ category, value }))
    .sort((a, b) => b.value - a.value)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-800">Por categoría</h2>
      {data.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-400">
          Sin datos para mostrar.
        </p>
      ) : (
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="h-52 w-full sm:w-1/2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="category"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {data.map((d) => (
                    <Cell key={d.category} fill={CATEGORY_COLORS[d.category]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="w-full space-y-2 sm:w-1/2">
            {data.map((d) => (
              <li
                key={d.category}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-2 text-slate-600">
                  <span
                    className="inline-block h-3 w-3 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[d.category] }}
                  />
                  {d.category}
                </span>
                <span className="font-medium text-slate-800">
                  {formatCurrency(d.value)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
