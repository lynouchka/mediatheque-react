const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "UTC",
})
const relativeFormatter = new Intl.RelativeTimeFormat("fr", { numeric: "auto" })
const MS_PER_DAY = 86_400_000

/** "2026-12-09" -> "9 décembre 2026" */
export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate))
}

/** Nombre de jours entiers entre aujourd'hui et la date (négatif si passée). */
export function daysUntil(isoDate: string, today: Date = new Date()): number {
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  return Math.round((Date.parse(isoDate) - todayUtc) / MS_PER_DAY)
}

/** "demain", "dans 14 jours", "il y a 3 jours" */
export function formatDueIn(isoDate: string, today: Date = new Date()): string {
  return relativeFormatter.format(daysUntil(isoDate, today), "day")
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

/** Date -> "2026-12-16" à partir des composantes LOCALES. */
export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${date.getFullYear()}-${month}-${day}`
}
