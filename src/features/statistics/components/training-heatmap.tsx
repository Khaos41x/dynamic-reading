import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { heatmapWeeks } from "@/data/mock-metrics"
import { cn } from "@/lib/utils"

const LEVEL_CLASSES = [
  "bg-surface-muted",
  "bg-success/25",
  "bg-success/45",
  "bg-success/70",
  "bg-success",
]

export function TrainingHeatmap() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Mapa de atividade</CardTitle>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>Menos</span>
          {LEVEL_CLASSES.map((c, i) => (
            <span key={i} className={cn("h-3 w-3 rounded-[4px]", c)} />
          ))}
          <span>Mais</span>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="scrollbar-calm overflow-x-auto pb-1">
          <div className="flex gap-1.5">
            {heatmapWeeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1.5">
                {week.map((level, di) => (
                  <span
                    key={di}
                    className={cn("h-4 w-4 rounded-[4px]", LEVEL_CLASSES[level])}
                    title={`Nível de treino: ${level}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
