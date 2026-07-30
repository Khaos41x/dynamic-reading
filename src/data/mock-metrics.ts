/**
 * Placeholder analytics layer.
 *
 * All values here are static samples so the UI can be designed and reviewed
 * before real training logic exists. Replace each function with a data source
 * (local persistence, API, etc.) as modules are implemented.
 */

export interface DailyMetric {
  /** ISO date (YYYY-MM-DD). */
  date: string
  accuracy: number
  reactionTime: number
  minutes: number
  sessions: number
}

export interface DashboardSummary {
  streak: number
  longestStreak: number
  weeklyMinutes: number
  accuracy: number
  averageReaction: number
  completedSessions: number
  /** Daily goal completion, 0–100. */
  dailyProgress: number
  dailyGoalMinutes: number
  dailyMinutesDone: number
}

export const dashboardSummary: DashboardSummary = {
  streak: 7,
  longestStreak: 19,
  weeklyMinutes: 84,
  accuracy: 92,
  averageReaction: 412,
  completedSessions: 34,
  dailyProgress: 65,
  dailyGoalMinutes: 10,
  dailyMinutesDone: 6.5,
}

const DAY_LABELS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]

export const weeklyMetrics: (DailyMetric & { label: string })[] = [
  { label: DAY_LABELS[0], date: "2026-07-24", accuracy: 88, reactionTime: 460, minutes: 12, sessions: 2 },
  { label: DAY_LABELS[1], date: "2026-07-25", accuracy: 90, reactionTime: 441, minutes: 9, sessions: 1 },
  { label: DAY_LABELS[2], date: "2026-07-26", accuracy: 89, reactionTime: 438, minutes: 14, sessions: 2 },
  { label: DAY_LABELS[3], date: "2026-07-27", accuracy: 93, reactionTime: 421, minutes: 10, sessions: 2 },
  { label: DAY_LABELS[4], date: "2026-07-28", accuracy: 92, reactionTime: 410, minutes: 15, sessions: 2 },
  { label: DAY_LABELS[5], date: "2026-07-29", accuracy: 94, reactionTime: 402, minutes: 18, sessions: 3 },
  { label: DAY_LABELS[6], date: "2026-07-30", accuracy: 92, reactionTime: 412, minutes: 6, sessions: 1 },
]

/** 12 weeks x 7 days of intensity values (0–4) for the heatmap. */
export const heatmapWeeks: number[][] = Array.from({ length: 12 }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => {
    const seed = (w * 7 + d) * 9301 + 49297
    return Math.floor(((seed % 233280) / 233280) * 5)
  }),
)

export interface ModuleStat {
  moduleId: string
  accuracy: number
  averageReaction: number
  sessions: number
  bestStreak: number
}

export const moduleStats: Record<string, ModuleStat> = {
  trigram: { moduleId: "trigram", accuracy: 91, averageReaction: 388, sessions: 12, bestStreak: 24 },
  rsvp: { moduleId: "rsvp", accuracy: 94, averageReaction: 0, sessions: 9, bestStreak: 15 },
  peripheral: { moduleId: "peripheral", accuracy: 87, averageReaction: 452, sessions: 8, bestStreak: 11 },
  crowding: { moduleId: "crowding", accuracy: 90, averageReaction: 430, sessions: 5, bestStreak: 9 },
}
