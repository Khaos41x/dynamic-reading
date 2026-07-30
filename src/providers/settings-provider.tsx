import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

export type Difficulty = "easy" | "medium" | "hard"

export interface TrainingSettings {
  /** Interval between stimuli, in milliseconds. Lower is faster. */
  trainingSpeed: number
  /** How long each stimulus stays on screen, in milliseconds. */
  exposureTime: number
  difficulty: Difficulty
  /** Base font size for stimuli, in pixels. */
  fontSize: number
  /** Letter spacing for stimuli, in em. */
  letterSpacing: number
  /** Target session length, in minutes. */
  sessionDuration: number
}

export const DEFAULT_SETTINGS: TrainingSettings = {
  trainingSpeed: 600,
  exposureTime: 220,
  difficulty: "medium",
  fontSize: 48,
  letterSpacing: 0.05,
  sessionDuration: 10,
}

interface SettingsContextValue {
  settings: TrainingSettings
  updateSetting: <K extends keyof TrainingSettings>(
    key: K,
    value: TrainingSettings[K],
  ) => void
  resetSettings: () => void
}

const STORAGE_KEY = "cognita.settings"

const SettingsContext = createContext<SettingsContextValue | undefined>(
  undefined,
)

function loadSettings(): TrainingSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<TrainingSettings>) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<TrainingSettings>(loadSettings)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  }, [settings])

  const updateSetting = useCallback<SettingsContextValue["updateSetting"]>(
    (key, value) => {
      setSettings((prev) => ({ ...prev, [key]: value }))
    },
    [],
  )

  const resetSettings = useCallback(() => setSettings(DEFAULT_SETTINGS), [])

  const value = useMemo<SettingsContextValue>(
    () => ({ settings, updateSetting, resetSettings }),
    [settings, updateSetting, resetSettings],
  )

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error("useSettings must be used within a SettingsProvider")
  return ctx
}
