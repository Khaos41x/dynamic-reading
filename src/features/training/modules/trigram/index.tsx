import { Shuffle } from "lucide-react"

import { TrainingStage } from "@/features/training/components/training-stage"
import type { ModuleSetting, TrainingModuleDefinition } from "@/features/training/types"

const SETTINGS: ModuleSetting[] = [
  {
    key: "exposureMs",
    label: "Tempo de exposição",
    description: "Quanto tempo o trigrama permanece visível.",
    unit: "ms",
    min: 40,
    max: 400,
    step: 10,
    defaultValue: 160,
  },
  {
    key: "trigramLength",
    label: "Caracteres por estímulo",
    description: "Número de letras apresentadas simultaneamente.",
    min: 3,
    max: 7,
    step: 1,
    defaultValue: 3,
  },
  {
    key: "interStimulusMs",
    label: "Intervalo entre estímulos",
    description: "Pausa antes do próximo trigrama aparecer.",
    unit: "ms",
    min: 300,
    max: 2000,
    step: 100,
    defaultValue: 900,
  },
]

function TrigramStage() {
  return (
    <TrainingStage instruction="Um trigrama aleatório será exibido por poucos milissegundos. Digite exatamente o que você percebeu — sem adivinhar.">
      <span className="font-mono text-[2.4em] leading-none font-semibold tracking-[0.18em]">
        ktr
      </span>
      <span className="text-sm tracking-normal text-muted-foreground">
        Reconhecimento em exposição única
      </span>
    </TrainingStage>
  )
}

export const trigramModule: TrainingModuleDefinition = {
  id: "trigram",
  slug: "trigrama",
  name: "Trigramas Aleatórios",
  tagline: "Amplia o span de reconhecimento em uma única fixação",
  description:
    "Sequências curtas e sem significado são exibidas em exposições muito breves, forçando o processamento paralelo das letras em vez da decodificação sequencial.",
  rationale:
    "Trigramas sem significado semântico isolam a etapa perceptiva da leitura. Como não há contexto para adivinhar, o ganho medido reflete aumento real do span visual por fixação.",
  icon: Shuffle,
  status: "soon",
  skills: ["Span visual", "Processamento paralelo", "Memória icônica"],
  settings: SETTINGS,
  Stage: TrigramStage,
}
