import type { ReactNode } from "react"

interface SettingRowProps {
  title: string
  description?: string
  control: ReactNode
  /** Stack the control below the text (useful for sliders). */
  stacked?: boolean
}

export function SettingRow({
  title,
  description,
  control,
  stacked,
}: SettingRowProps) {
  if (stacked) {
    return (
      <div className="flex flex-col gap-3 border-b border-border py-5 last:border-b-0">
        <div className="flex flex-col gap-1">
          <p className="text-[15px] font-medium">{title}</p>
          {description ? (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {control}
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between gap-6 border-b border-border py-5 last:border-b-0">
      <div className="flex flex-col gap-1">
        <p className="text-[15px] font-medium">{title}</p>
        {description ? (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  )
}
