import { cn } from "@/lib/utils"

interface SwitchProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  id?: string
  disabled?: boolean
  "aria-label"?: string
}

export function Switch({
  checked,
  onCheckedChange,
  id,
  disabled,
  ...props
}: SwitchProps) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative inline-flex h-7 w-[3.25rem] shrink-0 items-center rounded-full transition-colors duration-[180ms] ease-out focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring disabled:opacity-40",
        checked ? "bg-success" : "bg-surface-muted",
      )}
      {...props}
    >
      <span
        className={cn(
          "inline-block h-6 w-6 transform rounded-full bg-white shadow-soft transition-transform duration-[180ms] ease-out",
          checked ? "translate-x-[1.5rem]" : "translate-x-[0.125rem]",
        )}
      />
    </button>
  )
}
