import * as React from "react"

import { readStorage, writeStorage } from "@/lib/storage"
import { DEFAULT_SETTINGS, type AppSettings, type ThemePreference } from "./types"

const STORAGE_KEY = "settings"

interface SettingsContextValue {
  settings: AppSettings
  /** Effective color scheme after resolving the `system` preference. */
  resolvedTheme: "light" | "dark"
  updateSettings: (patch: Partial<AppSettings>) => void
  setTheme: (theme: ThemePreference) => void
  resetSettings: () => void
}

const SettingsContext = React.createContext<SettingsContextValue | null>(null)

function prefersDark() {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-color-scheme: dark)").matches
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = React.useState<AppSettings>(() =>
    readStorage(STORAGE_KEY, DEFAULT_SETTINGS),
  )
  const [systemDark, setSystemDark] = React.useState(prefersDark)

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  const resolvedTheme = settings.theme === "system" ? (systemDark ? "dark" : "light") : settings.theme

  React.useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", resolvedTheme === "dark")
    root.style.colorScheme = resolvedTheme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", resolvedTheme === "dark" ? "#000000" : "#F5F5F7")
  }, [resolvedTheme])

  React.useEffect(() => {
    writeStorage(STORAGE_KEY, settings)
  }, [settings])

  const value = React.useMemo<SettingsContextValue>(
    () => ({
      settings,
      resolvedTheme,
      updateSettings: (patch) => setSettings((current) => ({ ...current, ...patch })),
      setTheme: (theme) => setSettings((current) => ({ ...current, theme })),
      resetSettings: () => setSettings(DEFAULT_SETTINGS),
    }),
    [settings, resolvedTheme],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const context = React.useContext(SettingsContext)
  if (!context) throw new Error("useSettings deve ser usado dentro de <SettingsProvider>")
  return context
}
