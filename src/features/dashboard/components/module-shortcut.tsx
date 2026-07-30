import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import type { TrainingModule } from "@/features/training/modules"

export function ModuleShortcut({ module }: { module: TrainingModule }) {
  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.18 }}>
      <Link to={`/training/${module.slug}`} className="block focus-visible:outline-none">
        <Card className="group flex items-center gap-4 p-4 transition-shadow duration-[180ms] hover:shadow-float focus-within:ring-4 focus-within:ring-ring">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <module.icon className="h-5 w-5" strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{module.name}</p>
            <p className="truncate text-sm text-muted-foreground">
              {module.tagline}
            </p>
          </div>
          <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-[180ms] group-hover:translate-x-0.5" />
        </Card>
      </Link>
    </motion.div>
  )
}
