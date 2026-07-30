import { useNavigate } from "react-router-dom"
import { Flame, Play } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProgressRing } from "@/components/ui/progress-ring"
import type { DashboardSummary } from "@/data/mock-metrics"

export function TodayCard({ summary }: { summary: DashboardSummary }) {
  const navigate = useNavigate()

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-8 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-start gap-5">
          <Badge tone="warning">
            <Flame className="h-3.5 w-3.5" strokeWidth={2.4} />
            {summary.streak} dias de sequência
          </Badge>

          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-balance sm:text-3xl">
              Pronto para treinar hoje?
            </h2>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground text-pretty">
              Você completou {summary.dailyMinutesDone} de{" "}
              {summary.dailyGoalMinutes} minutos da sua meta diária. Mais uma
              sessão curta mantém o ritmo.
            </p>
          </div>

          <Button size="lg" onClick={() => navigate("/training")}>
            <Play className="h-5 w-5" strokeWidth={2.4} />
            Iniciar treino
          </Button>
        </div>

        <div className="flex items-center justify-center">
          <ProgressRing value={summary.dailyProgress} size={180} strokeWidth={14}>
            <span className="text-4xl font-semibold tabular-nums tracking-[-0.03em]">
              {summary.dailyProgress}%
            </span>
            <span className="mt-1 text-sm text-muted-foreground">meta diária</span>
          </ProgressRing>
        </div>
      </div>
    </Card>
  )
}
