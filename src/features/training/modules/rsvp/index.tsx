import { Gauge } from "lucide-react"

import { TrainingStage } from "@/features/training/components/training-stage"
import type { ModuleSetting, TrainingModuleDefinition } from "@/features/training/types"

const SETTINGS: ModuleSetting[] = [
  {
    key: "speedWpm",
    label: "Velocidade",
    description: "Ritmo de apresentação das palavras.",
    unit: "ppm",
    min: 150,
    max: 900,
    step: 25,
    defaultValue: 350,
  },
  {
    key: "chunkSize",
    label: "Palavras por bloco",
    description: "Quantas palavras aparecem juntas em cada exibição.",
    min: 1,
    max: 4,
    step: 1,
    defaultValue: 1,
  },
  {
    key: "punctuationPause",
    label: "Pausa em pontuação",
    description: "Tempo extra concedido ao fim de cada frase.",
    unit: "ms",
    min: 0,
    max: 400,
    step: 20,
    defaultValue: 120,
  },
]

function RsvpStage() {
  return (
    <TrainingStage instruction="As palavras aparecem em posição fixa, eliminando o movimento sacádico. Ao final do trecho, responda às perguntas de compreensão.">
      <span className="text-[1.6em] leading-none font-semibold">percepção</span>
      <span className="text-sm tracking-normal text-muted-foreground">
        Apresentação serial rápida com ponto de fixação estável
      </span>
    </TrainingStage>
  )
}

export const rsvpModule: TrainingModuleDefinition = {
  id: "rsvp",
  slug: "rsvp",
  name: "Leitura RSVP",
  tagline: "Elimina sacadas e regressões durante a leitura",
  description:
    "O texto é apresentado palavra por palavra em um ponto fixo da tela, removendo o custo motor dos movimentos oculares e revelando o limite real de processamento linguístico.",
  rationale:
    "Na leitura natural, até 30% do tempo é gasto em sacadas e regressões. O RSVP isola a velocidade de processamento léxico e serve como medida de linha de base confiável.",
  icon: Gauge,
  status: "soon",
  skills: ["Velocidade léxica", "Controle de regressão", "Compreensão"],
  settings: SETTINGS,
  Stage: RsvpStage,
}
