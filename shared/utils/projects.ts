export interface SortableProject {
  title: string
  date: string
  sortOrder?: number | null
}

export function getProjectYearNumber(date: string | Date): number {
  if (typeof date === 'string') {
    const match = date.trim().match(/^(\d{4})/)
    if (match) {
      return Number.parseInt(match[1]!, 10)
    }
  }
  const parsed = new Date(date)
  const year = parsed.getUTCFullYear()
  return Number.isFinite(year) ? year : 0
}

export function getProjectYear(date: string | Date): string {
  const year = getProjectYearNumber(date)
  return year > 0 ? String(year) : String(date)
}

export function sortProjects<T extends SortableProject>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    const yearDiff = getProjectYearNumber(b.date) - getProjectYearNumber(a.date)
    if (yearDiff !== 0) {
      return yearDiff
    }
    const orderA = typeof a.sortOrder === 'number' ? a.sortOrder : Number.MAX_SAFE_INTEGER
    const orderB = typeof b.sortOrder === 'number' ? b.sortOrder : Number.MAX_SAFE_INTEGER
    if (orderA !== orderB) {
      return orderA - orderB
    }
    return a.title.localeCompare(b.title)
  })
}
