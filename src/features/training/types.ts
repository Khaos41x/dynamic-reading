import type { ComponentType } from "react"
import type { LucideIcon } from "lucide-react"

export type TrainingModuleId = "trigram" | "rsvp" | "peripheral" | "crowding"

export type ModuleStatus = "available" | "beta" | "soon"

/** Props every training module receives from the module shell. */
export interface TrainingModuleProps {
  moduleId: TrainingModuleId
}

/** A single tunable knob exposed by a module, rendered generically by the UI. */
export interface ModuleSetting {
  key: string
  label: string
  description: string
  unit?: string
  min: number
  max: number
  step: number
  defaultValue: number
}

export interface TrainingModuleDefinition {
  id: TrainingModuleId
  /** URL segment: /training/:slug */
  slug: string
  name: string
  tagline: string
  description: string
  icon: LucideIcon
  status: ModuleStatus
  /** Cognitive abilities the module trains — surfaced as chips in the UI. */
  skills: string[]
  /** Scientific rationale shown on the module page. */
  rationale: string
  settings: ModuleSetting[]
  /** Placeholder-ready training surface. */
  Stage: ComponentType<TrainingModuleProps>
}

export const MODULE_STATUS_LABELS: Record<ModuleStatus, string> = {
  available: "Disponível",
  beta: "Beta",
  soon: "Em breve",
}
