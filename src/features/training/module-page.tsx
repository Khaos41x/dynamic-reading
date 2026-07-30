import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowLeft, Gauge, Settings2, Target, Timer, Trophy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/ui/stat-card"
import { getModuleBySlug } from "./modules"
import { TrainingStage } from "./components/training-stage"
import { useSettings } from "@/providers/settings-provider"
import { moduleStats } from "@/data/mock-metrics"

const difficultyLabel: Record<string, string> = {
  easy: "Fácil",
  medium: "Médio",
  hard: "Difícil",
}

export function ModulePage() {
  const { moduleSlug } = useParams()
  const module = getModuleBySlug(moduleSlug)
  const { settings } = useSettings()

  if (!module) return <Navigate to="/training" replace />

  const stats = moduleStats[module.id]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Button asChild variant="ghost" size="sm" className="w-fit px-2">
          <Link to="/training">
            <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
            Treino
          </Link>
        </Button>

        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <module.icon className="h-6 w-6" strokeWidth={2} />
          </span>
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              {module.name}
            </h1>
            <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground text-pretty">
              {module.description}
            </p>
          </div>
        </div>
      </div>

      <TrainingStage moduleName={module.name} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Session parameters */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Settings2 className="h-4 w-4 text-muted-foreground" strokeWidth={2.2} />
              Parâmetros da sessão
            </CardTitle>
            <Button asChild variant="subtle" size="sm">
              <Link to="/settings">Editar</Link>
            </Button>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 pt-4">
            <Parameter icon={Gauge} label="Velocidade" value={`${settings.trainingSpeed} ms`} />
            <Parameter icon={Timer} label="Exposição" value={`${settings.exposureTime} ms`} />
            <Parameter icon={Target} label="Dificuldade" value={difficultyLabel[settings.difficulty]} />
            <Parameter icon={Trophy} label="Duração" value={`${settings.sessionDuration} min`} />
          </CardContent>
        </Card>

        {/* Module statistics */}
        <div className="grid grid-cols-2 gap-4 self-start">
          <StatCard label="Precisão" value={`${stats.accuracy}%`} icon={Target} tone="success" />
          <StatCard
            label="Reação média"
            value={stats.averageReaction ? `${stats.averageReaction} ms` : "—"}
            icon={Timer}
            tone="accent"
          />
          <StatCard label="Sessões" value={`${stats.sessions}`} icon={Gauge} tone="accent" />
          <StatCard label="Melhor sequência" value={`${stats.bestStreak}`} icon={Trophy} tone="warning" />
        </div>
      </div>

      <Card className="border-dashed">
        <CardContent className="flex items-center gap-3">
          <Badge tone="accent">Em desenvolvimento</Badge>
          <p className="text-sm text-muted-foreground">
            O motor de estímulos e a pontuação deste módulo serão implementados
            sobre esta base.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

function Parameter({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Gauge
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-muted text-muted-foreground">
        <Icon className="h-4 w-4" strokeWidth={2} />
      </span>
      <div className="flex flex-col">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-sm font-medium tabular-nums">{value}</span>
      </div>
    </div>
  )
}
