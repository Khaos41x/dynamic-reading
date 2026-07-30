import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { useTheme } from "@/providers/theme-provider"

interface Point {
  label: string
  accuracy: number
  reactionTime: number
}

function useChartColors() {
  const { resolvedTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  return {
    accent: dark ? "#0a84ff" : "#007aff",
    success: dark ? "#30d158" : "#34c759",
    grid: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
    text: dark ? "#98989d" : "#6e6e73",
    surface: dark ? "#1c1c1e" : "#ffffff",
    border: dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
  }
}

function tooltipStyle(c: ReturnType<typeof useChartColors>) {
  return {
    borderRadius: 12,
    border: `1px solid ${c.border}`,
    background: c.surface,
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    fontSize: 13,
    color: c.text,
  }
}

export function AccuracyChart({ data }: { data: Point[] }) {
  const c = useChartColors()
  return (
    <Card>
      <CardHeader>
        <CardTitle>Precisão</CardTitle>
      </CardHeader>
      <CardContent className="h-64 pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
            <defs>
              <linearGradient id="accuracyFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={c.success} stopOpacity={0.28} />
                <stop offset="100%" stopColor={c.success} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={c.grid} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: c.text, fontSize: 12 }} />
            <YAxis domain={[70, 100]} tickLine={false} axisLine={false} tick={{ fill: c.text, fontSize: 12 }} />
            <Tooltip contentStyle={tooltipStyle(c)} cursor={{ stroke: c.grid }} formatter={(v) => [`${v}%`, "Precisão"]} />
            <Area
              type="monotone"
              dataKey="accuracy"
              stroke={c.success}
              strokeWidth={2.5}
              fill="url(#accuracyFill)"
              dot={false}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export function ReactionChart({ data }: { data: Point[] }) {
  const c = useChartColors()
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tempo de reação</CardTitle>
      </CardHeader>
      <CardContent className="h-64 pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
            <CartesianGrid vertical={false} stroke={c.grid} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: c.text, fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: c.text, fontSize: 12 }} />
            <Tooltip contentStyle={tooltipStyle(c)} cursor={{ fill: c.grid }} formatter={(v) => [`${v} ms`, "Reação"]} />
            <Bar dataKey="reactionTime" fill={c.accent} radius={[6, 6, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
