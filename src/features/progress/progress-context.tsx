import * as React from "react"

import { toISODate } from "@/lib/format"
import { readStorageRaw, writeStorage } from "@/lib/storage"
import type { TrainingModuleId } from "@/features/training/types"
import { generateDemoSessions } from "./demo-data"
import { aggregate, sessionsInLastDays, sessionsOn, streakSummary } from "./selectors"
import type { AggregateSummary, SessionRecord, StreakSummary } from "./types"

const STORAGE_KEY = "sessions"

interface ProgressState {
  sessions: SessionRecord[]
  /** True while the history is still the seeded placeholder dataset. */
  isDemoData: boolean
}

interface ProgressContextValue extends ProgressState {
  today: AggregateSummary
  week: AggregateSummary
  allTime: AggregateSummary
  streak: StreakSummary
  sessionsByModule: (moduleId: TrainingModuleId) => SessionRecord[]
  recordSession: (session: Omit<SessionRecord, "id" | "date" | "startedAt">) => void
  clearHistory: () => void
}

const ProgressContext = React.createContext<ProgressContextValue | null>(null)

function loadInitialState(): ProgressState {
  const stored = readStorageRaw<SessionRecord[] | null>(STORAGE_KEY, null)
  if (stored && stored.length > 0) return { sessions: stored, isDemoData: false }
  return { sessions: generateDemoSessions(), isDemoData: true }
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<ProgressState>(loadInitialState)

  const value = React.useMemo<ProgressContextValue>(() => {
    const { sessions, isDemoData } = state
    const todayIso = toISODate(new Date())

    const recordSession: ProgressContextValue["recordSession"] = (session) => {
      setState((current) => {
        const base = current.isDemoData ? [] : current.sessions
        const next = [
          ...base,
          {
            ...session,
            id: crypto.randomUUID(),
            date: toISODate(new Date()),
            startedAt: new Date().toISOString(),
          },
        ]
        writeStorage(STORAGE_KEY, next)
        return { sessions: next, isDemoData: false }
      })
    }

    return {
      sessions,
      isDemoData,
      today: aggregate(sessionsOn(sessions, todayIso)),
      week: aggregate(sessionsInLastDays(sessions, 7)),
      allTime: aggregate(sessions),
      streak: streakSummary(sessions),
      sessionsByModule: (moduleId) => sessions.filter((session) => session.moduleId === moduleId),
      recordSession,
      clearHistory: () => {
        writeStorage(STORAGE_KEY, [])
        setState({ sessions: [], isDemoData: false })
      },
    }
  }, [state])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = React.useContext(ProgressContext)
  if (!context) throw new Error("useProgress deve ser usado dentro de <ProgressProvider>")
  return context
}
