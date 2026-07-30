const LOCALE = "pt-BR"

/** 4520 -> "4,5 s" · 620 -> "620 ms" */
export function formatDuration(ms: number) {
  if (ms < 1000) return `${Math.round(ms)} ms`
  return `${(ms / 1000).toLocaleString(LOCALE, { maximumFractionDigits: 1 })} s`
}

/** 95 -> "1 h 35 min" · 42 -> "42 min" */
export function formatMinutes(minutes: number) {
  const total = Math.max(0, Math.round(minutes))
  const hours = Math.floor(total / 60)
  const rest = total % 60

  if (hours === 0) return `${rest} min`
  if (rest === 0) return `${hours} h`
  return `${hours} h ${rest} min`
}

/** 0.9234 -> "92%" */
export function formatPercent(ratio: number, fractionDigits = 0) {
  return `${(ratio * 100).toLocaleString(LOCALE, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })}%`
}

export function formatNumber(value: number, fractionDigits = 0) {
  return value.toLocaleString(LOCALE, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })
}

/** ISO date (yyyy-mm-dd) in local time. */
export function toISODate(date: Date) {
  const offset = date.getTimezoneOffset() * 60_000
  return new Date(date.getTime() - offset).toISOString().slice(0, 10)
}

export function formatDateLabel(iso: string) {
  const date = new Date(`${iso}T00:00:00`)
  return date.toLocaleDateString(LOCALE, { day: "2-digit", month: "short" })
}

export function formatWeekdayShort(iso: string) {
  const date = new Date(`${iso}T00:00:00`)
  return date.toLocaleDateString(LOCALE, { weekday: "short" }).replace(".", "")
}
