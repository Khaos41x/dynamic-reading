import { Link } from "react-router-dom"
import { ArrowUpRight, Clock } from "lucide-react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TrainingModule } from "@/features/training/modules"

export function ModuleCard({ module }: { module: TrainingModule }) {
  return (
    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.18 }} className="h-full">
      <Link
        to={`/training/${module.slug}`}
        className="block h-full focus-visible:outline-none"
      >
        <Card className="group flex h-full flex-col gap-5 p-6 transition-shadow duration-[180ms] hover:shadow-float focus-within:ring-4 focus-within:ring-ring">
          <div className="flex items-start justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <module.icon className="h-6 w-6" strokeWidth={2} />
            </span>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-[180ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold tracking-[-0.01em]">
              {module.name}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
              {module.description}
            </p>
          </div>

          <div className="mt-auto flex items-center gap-2 pt-1">
            <Badge tone="accent">{module.focus}</Badge>
            <Badge>
              <Clock className="h-3.5 w-3.5" strokeWidth={2.2} />
              {module.estimate}
            </Badge>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}
