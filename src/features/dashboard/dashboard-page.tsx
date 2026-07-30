import { Clock, Crosshair, Target, Timer, Trophy } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { TodayCard } from "./components/today-card"
import { ModuleShortcut } from "./components/module-shortcut"
import { dashboardSummary } from "@/data/mock-metrics"
import { TRAINING_MODULES } from "@/features/training/modules"
import { formatDuration } from "@/lib/utils"

function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Bom dia"
  if (hour < 18) return "Boa tarde"
  return "Boa noite"
}

export function DashboardPage() {
  const s = dashboardSummary

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`${greeting()}`}
        description="Acompanhe seu progresso e mantenha a mente afiada com sessões curtas e consistentes."
      />

      <TodayCard summary={s} />

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Resumo
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          <StatCard
            label="Sequência atual"
            value={`${s.streak} dias`}
            icon={Trophy}
            tone="warning"
            hint={`Recorde: ${s.longestStreak} dias`}
          />
          <StatCard
            label="Tempo semanal"
            value={formatDuration(s.weeklyMinutes * 60)}
            icon={Clock}
            tone="accent"
          />
          <StatCard
            label="Precisão"
            value={`${s.accuracy}%`}
            icon={Target}
            tone="success"
          />
          <StatCard
            label="Reação média"
            value={`${s.averageReaction} ms`}
            icon={Timer}
            tone="accent"
          />
          <StatCard
            label="Sessões concluídas"
            value={`${s.completedSessions}`}
            icon={Crosshair}
            tone="success"
          />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Continuar treinando
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {TRAINING_MODULES.map((module) => (
            <ModuleShortcut key={module.id} module={module} />
          ))}
        </div>
      </section>
    </div>
  )
}
