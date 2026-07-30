import { PageHeader } from "@/components/ui/page-header"
import { ModuleCard } from "./components/module-card"
import { TRAINING_MODULES } from "./modules"

export function TrainingPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Treino"
        description="Cada módulo isola uma habilidade perceptiva específica. Escolha um para começar uma sessão."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {TRAINING_MODULES.map((module) => (
          <ModuleCard key={module.id} module={module} />
        ))}
      </div>
    </div>
  )
}
