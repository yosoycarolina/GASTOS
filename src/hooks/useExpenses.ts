import { useCallback, useEffect, useState } from 'react'
import type { Expense } from '../lib/types'

const STORAGE_KEY = 'gastos.expenses.v1'

function load(): Expense[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Expense[]
  } catch {
    return []
  }
}

export type NewExpense = Omit<Expense, 'id' | 'createdAt'>

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
  }, [expenses])

  const addExpense = useCallback((input: NewExpense) => {
    const expense: Expense = {
      ...input,
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : String(Date.now() + Math.random()),
      createdAt: Date.now(),
    }
    setExpenses((prev) => [expense, ...prev])
  }, [])

  const removeExpense = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const clearAll = useCallback(() => setExpenses([]), [])

  return { expenses, addExpense, removeExpense, clearAll }
}
