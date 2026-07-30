import { toISODate } from "@/lib/format"
import type { TrainingModuleId } from "@/features/training/types"
import { addDays } from "./selectors"
import type { SessionRecord } from "./types"

const MODULE_IDS: TrainingModuleId[] = ["trigram", "rsvp", "peripheral", "crowding"]

/** Deterministic pseudo-random generator so the demo never flickers between reloads. */
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 1_664_525 + 1_013_904_223) % 4_294_967_296
    return state / 4_294_967_296
  }
}

/**
 * Placeholder history used until real sessions are recorded.
 * Replace with the persisted/remote history once the engines are implemented.
 */
export function generateDemoSessions(days = 84): SessionRecord[] {
  const random = seeded(20_260_730)
  const today = new Date()
  const sessions: SessionRecord[] = []

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = addDays(today, -offset)
    const iso = toISODate(date)
    const weekday = date.getDay()

    // Simulate rest days, more likely on weekends.
    const restChance = weekday === 0 || weekday === 6 ? 0.55 : 0.18
    if (random() < restChance) continue

    const sessionCount = random() > 0.7 ? 2 : 1
    // Learning curve: performance improves as the offset shrinks.
    const maturity = (days - offset) / days

    for (let index = 0; index < sessionCount; index += 1) {
      const moduleId = MODULE_IDS[Math.floor(random() * MODULE_IDS.length)]
      const items = 40 + Math.round(random() * 60)

      sessions.push({
        id: `demo-${iso}-${index}`,
        moduleId,
        date: iso,
        startedAt: new Date(date.setHours(8 + Math.floor(random() * 12), 15, 0, 0)).toISOString(),
        durationMinutes: 6 + Math.round(random() * 9),
        accuracy: Math.min(0.98, 0.62 + maturity * 0.26 + random() * 0.06),
        avgReactionMs: Math.max(280, 690 - maturity * 240 - random() * 40),
        items,
      })
    }
  }

  return sessions
}
