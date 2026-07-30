import { AlignHorizontalSpaceAround } from "lucide-react"

import { TrainingStage } from "@/features/training/components/training-stage"
import type { ModuleSetting, TrainingModuleDefinition } from "@/features/training/types"

const SETTINGS: ModuleSetting[] = [
  {
    key: "flankerSpacing",
    label: "Espaçamento dos flancos",
    description: "Distância entre o alvo e as letras que o cercam.",
    unit: "em",
    min: 0,
    max: 1,
    step: 0.05,
    defaultValue: 0.3,
  },
  {
    key: "exposureMs",
    label: "Tempo de exposição",
    description: "Janela de apresentação do conjunto alvo + flancos.",
    unit: "ms",
    min: 40,
    max: 300,
    step: 10,
    defaultValue: 140,
  },
  {
    key: "flankerCount",
    label: "Flancos por lado",
    description: "Quantidade de distratores em cada lado do alvo.",
    min: 1,
    max: 3,
    step: 1,
    defaultValue: 1,
  },
]

function CrowdingStage() {
  return (
    <TrainingStage instruction="Identifique apenas a letra central, ignorando os distratores laterais. O espaçamento diminui conforme sua precisão aumenta.">
      <span className="font-mono text-[1.8em] leading-none" aria-label="Alvo entre distratores">
        <span className="text-muted-foreground">n</span>
        <span className="text-foreground">e</span>
        <span className="text-muted-foreground">x</span>
      </span>
      <span className="text-sm tracking-normal text-muted-foreground">
        Redução progressiva do efeito de aglomeração
      </span>
    </TrainingStage>
  )
}

export const crowdingModule: TrainingModuleDefinition = {
  id: "crowding",
  slug: "crowding",
  name: "Redução de Crowding",
  tagline: "Melhora a discriminação de letras em texto denso",
  description:
    "O alvo é apresentado entre distratores cada vez mais próximos, reduzindo a interferência lateral que limita a leitura de texto compacto.",
  rationale:
    "O crowding é o principal fator limitante da leitura periférica. Reduzir a zona crítica de interferência aumenta o número de caracteres identificáveis por fixação.",
  icon: AlignHorizontalSpaceAround,
  status: "soon",
  skills: ["Resolução espacial", "Inibição de distratores", "Densidade de texto"],
  settings: SETTINGS,
  Stage: CrowdingStage,
}
