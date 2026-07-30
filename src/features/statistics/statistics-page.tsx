import { useMemo, useState } from "react"
import { Target, Timer, TrendingUp, Trophy } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { SegmentedControl } from "@/components/ui/segmented-control"
import { AccuracyChart, ReactionChart } from "./components/trend-charts"
import { TrainingHeatmap } from "./components/training-heatmap"
import { weeklyMetrics } from "@/data/mock-metrics"

type Period = "daily" | "weekly" | "monthly"

const PERIODS = [
  { label: "Diário", value: "daily" as const },
  { label: "Semanal", value: "weekly" as const },
  { label: "Mensal", value: "monthly" as const },
]

/** Placeholder datasets per period — swap for real aggregations later. */
function useSeries(period: Period) {
  return useMemo(() => {
    if (period === "weekly") {
      return weeklyMetrics.map((d) => ({
        label: d.label,
        accuracy: d.accuracy,
        reactionTime: d.reactionTime,
      }))
    }
    if (period === "monthly") {
      return ["Sem 1", "Sem 2", "Sem 3", "Sem 4"].map((label, i) => ({
        label,
        accuracy: 86 + i * 2,
        reactionTime: 455 - i * 14,
      }))
    }
    // daily — hourly sample
    return ["9h", "12h", "15h", "18h", "21h"].map((label, i) => ({
      label,
      accuracy: 88 + i,
      reactionTime: 430 - i * 6,
    }))
  }, [period])
}

export function StatisticsPage() {
  const [period, setPeriod] = useState<Period>("weekly")
  const data = useSeries(period)

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Estatísticas"
        description="Visualize a evolução da sua precisão, tempo de reação e consistência ao longo do tempo."
        actions={
          <SegmentedControl
            aria-label="Selecionar período"
            options={PERIODS}
            value={period}
            onChange={setPeriod}
          />
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Precisão média" value="92%" icon={Target} tone="success" />
        <StatCard label="Reação média" value="412 ms" icon={Timer} tone="accent" />
        <StatCard label="Evolução" value="+8%" icon={TrendingUp} tone="success" hint="vs. período anterior" />
        <StatCard label="Maior sequência" value="19 dias" icon={Trophy} tone="warning" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AccuracyChart data={data} />
        <ReactionChart data={data} />
      </div>

      <TrainingHeatmap />
    </div>
  )
}
