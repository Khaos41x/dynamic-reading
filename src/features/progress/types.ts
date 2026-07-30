import type { TrainingModuleId } from "@/features/training/types"

/** One completed training session — the atomic unit of all statistics. */
export interface SessionRecord {
  id: string
  moduleId: TrainingModuleId
  /** ISO date (yyyy-mm-dd) in local time. */
  date: string
  /** Full ISO timestamp of when the session started. */
  startedAt: string
  durationMinutes: number
  /** Ratio between 0 and 1. */
  accuracy: number
  avgReactionMs: number
  /** Number of stimuli answered. */
  items: number
}

export interface DailySummary {
  date: string
  minutes: number
  accuracy: number
  avgReactionMs: number
  sessions: number
}

export interface StreakSummary {
  current: number
  longest: number
}

export interface AggregateSummary {
  minutes: number
  sessions: number
  accuracy: number
  avgReactionMs: number
  items: number
}

export type StatsRange = "daily" | "weekly" | "monthly"

export const RANGE_LABELS: Record<StatsRange, string> = {
  daily: "Diário",
  weekly: "Semanal",
  monthly: "Mensal",
}

/** Daily training goal in minutes — future: user configurable. */
export const DAILY_GOAL_MINUTES = 15
