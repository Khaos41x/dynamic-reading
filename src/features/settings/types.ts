export type ThemePreference = "light" | "dark" | "system"

export type Difficulty = "gentle" | "standard" | "intense"

export interface TrainingPreferences {
  /** Words / stimuli per minute used by pacing engines. */
  speedWpm: number
  /** How long a stimulus stays on screen, in milliseconds. */
  exposureMs: number
  difficulty: Difficulty
  /** Base stimulus font size in pixels. */
  fontSizePx: number
  /** Extra letter spacing in em units. */
  letterSpacingEm: number
  /** Target session length in minutes. */
  sessionMinutes: number
  soundEnabled: boolean
  reducedMotion: boolean
}

export interface AppSettings extends TrainingPreferences {
  theme: ThemePreference
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  gentle: "Suave",
  standard: "Padrão",
  intense: "Intenso",
}

export const DEFAULT_SETTINGS: AppSettings = {
  theme: "system",
  speedWpm: 320,
  exposureMs: 220,
  difficulty: "standard",
  fontSizePx: 32,
  letterSpacingEm: 0,
  sessionMinutes: 10,
  soundEnabled: true,
  reducedMotion: false,
}

/** Bounds shared by the settings UI and the training engines. */
export const SETTINGS_RANGES = {
  speedWpm: { min: 120, max: 900, step: 20 },
  exposureMs: { min: 40, max: 600, step: 10 },
  fontSizePx: { min: 16, max: 72, step: 2 },
  letterSpacingEm: { min: 0, max: 0.4, step: 0.02 },
  sessionMinutes: { min: 2, max: 45, step: 1 },
} as const
