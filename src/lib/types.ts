export type Category =
  | 'Comida'
  | 'Transporte'
  | 'Hogar'
  | 'Salud'
  | 'Ocio'
  | 'Educación'
  | 'Compras'
  | 'Otros'

export interface Expense {
  id: string
  description: string
  amount: number
  category: Category
  date: string // ISO date string: YYYY-MM-DD
  createdAt: number
}

export type Period = 'day' | 'week' | 'month'

export const CATEGORIES: Category[] = [
  'Comida',
  'Transporte',
  'Hogar',
  'Salud',
  'Ocio',
  'Educación',
  'Compras',
  'Otros',
]

export const CATEGORY_COLORS: Record<Category, string> = {
  Comida: '#f97316',
  Transporte: '#3b82f6',
  Hogar: '#8b5cf6',
  Salud: '#ef4444',
  Ocio: '#ec4899',
  Educación: '#14b8a6',
  Compras: '#eab308',
  Otros: '#64748b',
}
