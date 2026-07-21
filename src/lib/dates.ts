import type { Period } from './types'

/** Local date as YYYY-MM-DD (avoids UTC off-by-one from toISOString). */
export function toISODate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function todayISO(): string {
  return toISODate(new Date())
}

function parseISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** Monday-based start of week. */
function startOfWeek(date: Date): Date {
  const d = new Date(date)
  const day = (d.getDay() + 6) % 7 // 0 = Monday
  d.setDate(d.getDate() - day)
  d.setHours(0, 0, 0, 0)
  return d
}

/**
 * Returns true when `iso` falls in the same period (day/week/month) as
 * `reference`.
 */
export function isSamePeriod(iso: string, reference: Date, period: Period): boolean {
  const date = parseISO(iso)
  switch (period) {
    case 'day':
      return toISODate(date) === toISODate(reference)
    case 'week': {
      const start = startOfWeek(reference)
      const end = new Date(start)
      end.setDate(end.getDate() + 7)
      return date >= start && date < end
    }
    case 'month':
      return (
        date.getFullYear() === reference.getFullYear() &&
        date.getMonth() === reference.getMonth()
      )
  }
}

export function periodLabel(reference: Date, period: Period): string {
  switch (period) {
    case 'day':
      return new Intl.DateTimeFormat('es-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }).format(reference)
    case 'week': {
      const start = startOfWeek(reference)
      const end = new Date(start)
      end.setDate(end.getDate() + 6)
      const fmt = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' })
      return `${fmt.format(start)} – ${fmt.format(end)}`
    }
    case 'month':
      return new Intl.DateTimeFormat('es-ES', {
        month: 'long',
        year: 'numeric',
      }).format(reference)
  }
}
