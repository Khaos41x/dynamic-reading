import { Scan } from "lucide-react"

import { TrainingStage } from "@/features/training/components/training-stage"
import type { ModuleSetting, TrainingModuleDefinition } from "@/features/training/types"

const SETTINGS: ModuleSetting[] = [
  {
    key: "eccentricity",
    label: "Excentricidade",
    description: "Distância do estímulo em relação ao ponto de fixação.",
    unit: "°",
    min: 2,
    max: 14,
    step: 1,
    defaultValue: 6,
  },
  {
    key: "exposureMs",
    label: "Tempo de exposição",
    description: "Janela de apresentação do estímulo periférico.",
    unit: "ms",
    min: 40,
    max: 300,
    step: 10,
    defaultValue: 120,
  },
  {
    key: "targets",
    label: "Alvos simultâneos",
    description: "Quantidade de estímulos apresentados por tentativa.",
    min: 1,
    max: 4,
    step: 1,
    defaultValue: 2,
  },
]

function PeripheralStage() {
  return (
    <TrainingStage instruction="Mantenha o olhar no ponto central. Identifique os estímulos que aparecem na periferia sem mover os olhos.">
      <div
        aria-hidden="true"
        className="relative grid size-56 place-items-center rounded-full border border-dashed border-border"
      >
        <span className="absolute top-6 font-mono text-[0.5em] text-muted-foreground">R</span>
        <span className="absolute right-6 font-mono text-[0.5em] text-muted-foreground">M</span>
        <span className="absolute bottom-6 font-mono text-[0.5em] text-muted-foreground">A</span>
        <span className="absolute left-6 font-mono text-[0.5em] text-muted-foreground">S</span>
        <span className="size-2.5 rounded-full bg-primary" />
      </div>
      <span className="text-sm tracking-normal text-muted-foreground">
        Fixação central com detecção periférica
      </span>
    </TrainingStage>
  )
}

export const peripheralModule: TrainingModuleDefinition = {
  id: "peripheral",
  slug: "visao-periferica",
  name: "Visão Periférica",
  tagline: "Expande o campo útil de visão ao redor da fixação",
  description:
    "Estímulos surgem fora do centro da retina enquanto o olhar permanece fixo, treinando o campo visual útil que determina quanta informação é capturada por fixação.",
  rationale:
    "O Useful Field of View (UFOV) é preditor direto de eficiência em leitura e busca visual. Treiná-lo aumenta a quantidade de texto processado sem sacadas adicionais.",
  icon: Scan,
  status: "soon",
  skills: ["Campo visual útil", "Atenção distribuída", "Estabilidade de fixação"],
  settings: SETTINGS,
  Stage: PeripheralStage,
}
