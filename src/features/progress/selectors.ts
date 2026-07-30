import { toISODate } from "@/lib/format"
import type { AggregateSummary, DailySummary, SessionRecord, StreakSummary } from "./types"

const EMPTY_AGGREGATE: AggregateSummary = {
  minutes: 0,
  sessions: 0,
  accuracy: 0,
  avgReactionMs: 0,
  items: 0,
}

export function aggregate(sessions: SessionRecord[]): AggregateSummary {
  if (sessions.length === 0) return EMPTY_AGGREGATE

  const totals = sessions.reduce(
    (acc, session) => ({
      minutes: acc.minutes + session.durationMinutes,
      items: acc.items + session.items,
      weightedAccuracy: acc.weightedAccuracy + session.accuracy * session.items,
      weightedReaction: acc.weightedReaction + session.avgReactionMs * session.items,
    }),
    { minutes: 0, items: 0, weightedAccuracy: 0, weightedReaction: 0 },
  )

  const itemBase = totals.items || 1

  return {
    minutes: totals.minutes,
    sessions: sessions.length,
    accuracy: totals.weightedAccuracy / itemBase,
    avgReactionMs: totals.weightedReaction / itemBase,
    items: totals.items,
  }
}

export function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/** Sessions from the last `days` days, including today. */
export function sessionsInLastDays(sessions: SessionRecord[], days: number) {
  const threshold = toISODate(addDays(new Date(), -(days - 1)))
  return sessions.filter((session) => session.date >= threshold)
}

export function sessionsOn(sessions: SessionRecord[], isoDate: string) {
  return sessions.filter((session) => session.date === isoDate)
}

/** Continuous daily series (gaps filled with zeroes) ending today. */
export function dailySeries(sessions: SessionRecord[], days: number): DailySummary[] {
  const byDate = new Map<string, SessionRecord[]>()
  for (const session of sessions) {
    const bucket = byDate.get(session.date) ?? []
    bucket.push(session)
    byDate.set(session.date, bucket)
  }

  const today = new Date()

  return Array.from({ length: days }, (_, index) => {
    const date = toISODate(addDays(today, -(days - 1 - index)))
    const summary = aggregate(byDate.get(date) ?? [])
    return {
      date,
      minutes: summary.minutes,
      accuracy: summary.accuracy,
      avgReactionMs: summary.avgReactionMs,
      sessions: summary.sessions,
    }
  })
}

export function streakSummary(sessions: SessionRecord[]): StreakSummary {
  const trainedDays = new Set(sessions.map((session) => session.date))
  if (trainedDays.size === 0) return { current: 0, longest: 0 }

  const sorted = Array.from(trainedDays).sort()

  let longest = 1
  let run = 1
  for (let index = 1; index < sorted.length; index += 1) {
    const previous = new Date(`${sorted[index - 1]}T00:00:00`)
    const current = new Date(`${sorted[index]}T00:00:00`)
    const diffDays = Math.round((current.getTime() - previous.getTime()) / 86_400_000)
    run = diffDays === 1 ? run + 1 : 1
    longest = Math.max(longest, run)
  }

  const today = new Date()
  let current = 0
  let cursor = trainedDays.has(toISODate(today)) ? today : addDays(today, -1)

  if (!trainedDays.has(toISODate(cursor))) return { current: 0, longest }

  while (trainedDays.has(toISODate(cursor))) {
    current += 1
    cursor = addDays(cursor, -1)
  }

  return { current, longest }
}

/** Group a daily series into fixed-size buckets (weeks, months, ...). */
export function bucketSeries(series: DailySummary[], size: number): DailySummary[] {
  const buckets: DailySummary[] = []

  for (let index = 0; index < series.length; index += size) {
    const slice = series.slice(index, index + size)
    const withActivity = slice.filter((day) => day.sessions > 0)
    const accuracy =
      withActivity.reduce((sum, day) => sum + day.accuracy, 0) / (withActivity.length || 1)
    const reaction =
      withActivity.reduce((sum, day) => sum + day.avgReactionMs, 0) / (withActivity.length || 1)

    buckets.push({
      date: slice[0].date,
      minutes: slice.reduce((sum, day) => sum + day.minutes, 0),
      sessions: slice.reduce((sum, day) => sum + day.sessions, 0),
      accuracy,
      avgReactionMs: reaction,
    })
  }

  return buckets
}
