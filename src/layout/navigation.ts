import {
  BarChart3,
  Dumbbell,
  LayoutDashboard,
  Settings,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
  /** Match nested routes (e.g. /training/rsvp) as active. */
  matchNested?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Painel", to: "/", icon: LayoutDashboard },
  { label: "Treino", to: "/training", icon: Dumbbell, matchNested: true },
  { label: "Estatísticas", to: "/statistics", icon: BarChart3 },
  { label: "Ajustes", to: "/settings", icon: Settings },
]
