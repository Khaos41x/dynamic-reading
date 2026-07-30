import * as React from "react"
import { motion } from "framer-motion"
import { Play, Wrench } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useSettings } from "@/features/settings/settings-context"
import { cn } from "@/lib/utils"

interface TrainingStageProps {
  /** Short description of the interaction the engine will implement. */
  instruction: string
  /** Visual preview of the stimulus — replaced by the engine output later. */
  children: React.ReactNode
  className?: string
}

/**
 * Neutral, distraction-free canvas shared by every training module.
 *
 * The engine (stimulus scheduling, scoring, adaptive difficulty) is not wired
 * yet: this shell defines the contract every module will plug into.
 */
export function TrainingStage({ instruction, children, className }: TrainingStageProps) {
  const { settings } = useSettings()

  return (
    <div className="flex flex-col gap-6">
      <div
        className={cn(
          "relative flex min-h-[22rem] items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-soft",
          className,
        )}
        role="group"
        aria-label="Área de estímulo do treino"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-5">
          <Badge tone="outline">
            <Wrench aria-hidden="true" />
            Pré-visualização — motor de treino pendente
          </Badge>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
          className="flex flex-col items-center gap-8 text-center"
          style={{
            fontSize: `${settings.fontSizePx}px`,
            letterSpacing: `${settings.letterSpacingEm}em`,
          }}
        >
          {children}
        </motion.div>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground text-pretty">
          {instruction}
        </p>
        <Button size="lg" disabled aria-describedby="stage-pending">
          <Play aria-hidden="true" />
          Iniciar sessão
        </Button>
      </div>
      <p id="stage-pending" className="sr-only">
        O motor de treino ainda será implementado.
      </p>
    </div>
  )
}
