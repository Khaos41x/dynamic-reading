import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Play, Square } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useSettings } from "@/providers/settings-provider"

/**
 * Neutral training surface shared by every module.
 *
 * The actual stimulus rendering + scoring logic is intentionally not
 * implemented yet — this scaffolds the play/stop lifecycle and the focused
 * "arena" layout so each module can plug its own engine in later.
 */
export function TrainingStage({ moduleName }: { moduleName: string }) {
  const [running, setRunning] = useState(false)
  const { settings } = useSettings()

  return (
    <Card className="relative flex min-h-[22rem] flex-col items-center justify-center gap-6 overflow-hidden p-8">
      {/* Central fixation point — a common feature across perception drills */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="h-1.5 w-1.5 rounded-full bg-border" />
      </div>

      <AnimatePresence mode="wait">
        {running ? (
          <motion.div
            key="running"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            <span
              className="font-semibold tracking-widest text-foreground"
              style={{
                fontSize: settings.fontSize,
                letterSpacing: `${settings.letterSpacing}em`,
              }}
            >
              ●
            </span>
            <p className="text-sm text-muted-foreground">
              Motor de estímulos em breve — mantenha o olhar no centro.
            </p>
            <Button variant="secondary" onClick={() => setRunning(false)}>
              <Square className="h-4 w-4" strokeWidth={2.4} />
              Encerrar sessão
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex flex-col items-center gap-4 text-center"
          >
            <h3 className="text-xl font-semibold tracking-[-0.01em]">
              {moduleName}
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
              Ajuste os parâmetros abaixo e inicie quando estiver pronto. Fixe o
              olhar no ponto central durante toda a sessão.
            </p>
            <Button size="lg" onClick={() => setRunning(true)}>
              <Play className="h-5 w-5" strokeWidth={2.4} />
              Iniciar sessão
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
