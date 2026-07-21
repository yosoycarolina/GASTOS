import { useMemo, useState } from 'react'
import { useExpenses } from './hooks/useExpenses'
import { isSamePeriod, periodLabel } from './lib/dates'
import type { Period } from './lib/types'
import { ExpenseForm } from './components/ExpenseForm'
import { PeriodTabs } from './components/PeriodTabs'
import { SummaryCards } from './components/SummaryCards'
import { CategoryChart } from './components/CategoryChart'
import { ExpenseList } from './components/ExpenseList'

export default function App() {
  const { expenses, addExpense, removeExpense } = useExpenses()
  const [period, setPeriod] = useState<Period>('day')
  const reference = useMemo(() => new Date(), [])

  const filtered = useMemo(
    () =>
      expenses
        .filter((e) => isSamePeriod(e.date, reference, period))
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.createdAt - a.createdAt)),
    [expenses, reference, period],
  )

  const total = filtered.reduce((sum, e) => sum + e.amount, 0)
  const average = filtered.length > 0 ? total / filtered.length : 0

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Mis Gastos
        </h1>
        <p className="mt-1 text-slate-500">
          Registra y visualiza tus gastos diarios, semanales y mensuales.
        </p>
      </header>

      <div className="mb-6">
        <PeriodTabs value={period} onChange={setPeriod} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <ExpenseForm onAdd={addExpense} />
        </div>

        <div className="space-y-6">
          <SummaryCards
            total={total}
            count={filtered.length}
            average={average}
            periodLabel={periodLabel(reference, period)}
          />
          <CategoryChart expenses={filtered} />
          <ExpenseList expenses={filtered} onRemove={removeExpense} />
        </div>
      </div>

      <footer className="mt-10 text-center text-xs text-slate-400">
        Tus datos se guardan solo en este navegador (localStorage).
      </footer>
    </div>
  )
}
