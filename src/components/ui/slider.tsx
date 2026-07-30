import { useId } from "react"
import { cn } from "@/lib/utils"

interface SliderProps {
  value: number
  min: number
  max: number
  step?: number
  onValueChange: (value: number) => void
  label?: string
  /** Formats the displayed value, e.g. `(v) => `${v}ms``. */
  format?: (value: number) => string
  disabled?: boolean
  className?: string
}

export function Slider({
  value,
  min,
  max,
  step = 1,
  onValueChange,
  label,
  format,
  disabled,
  className,
}: SliderProps) {
  const id = useId()
  const percent = ((value - min) / (max - min)) * 100

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {label ? (
        <div className="flex items-center justify-between">
          <label htmlFor={id} className="text-sm font-medium text-foreground">
            {label}
          </label>
          <span className="text-sm tabular-nums text-muted-foreground">
            {format ? format(value) : value}
          </span>
        </div>
      ) : null}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onValueChange(Number(e.target.value))}
        className="cognita-slider"
        style={{
          background: `linear-gradient(to right, var(--color-accent) ${percent}%, var(--color-surface-muted) ${percent}%)`,
        }}
      />
    </div>
  )
}
