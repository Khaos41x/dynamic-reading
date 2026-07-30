import { Eye, Grid2x2, ScanEye, Type, type LucideIcon } from "lucide-react"

export type ModuleId =
  | "trigram"
  | "rsvp"
  | "peripheral"
  | "crowding"

export interface TrainingModule {
  id: ModuleId
  /** URL segment under /training. */
  slug: string
  name: string
  tagline: string
  description: string
  icon: LucideIcon
  /** The cognitive skill this module targets. */
  focus: string
  /** Estimated typical session length copy. */
  estimate: string
}

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: "trigram",
    slug: "trigram",
    name: "Reconhecimento de Trigramas",
    tagline: "Percepção em lampejo",
    description:
      "Grupos de três letras aparecem por milissegundos. Treine seu cérebro para capturar informação em um único fixar do olhar.",
    icon: Type,
    focus: "Reconhecimento rápido",
    estimate: "3–8 min",
  },
  {
    id: "rsvp",
    slug: "rsvp",
    name: "Leitura RSVP",
    tagline: "Apresentação serial rápida",
    description:
      "Palavras são apresentadas uma a uma em um ponto fixo, eliminando movimentos sacádicos e treinando a velocidade de processamento.",
    icon: ScanEye,
    focus: "Eficiência de leitura",
    estimate: "5–12 min",
  },
  {
    id: "peripheral",
    slug: "peripheral",
    name: "Visão Periférica",
    tagline: "Expansão do campo visual",
    description:
      "Identifique estímulos nas bordas do seu campo de visão mantendo o foco central. Amplia o intervalo de percepção.",
    icon: Eye,
    focus: "Amplitude periférica",
    estimate: "4–10 min",
  },
  {
    id: "crowding",
    slug: "crowding",
    name: "Redução de Aglomeração",
    tagline: "Resolução em multidão",
    description:
      "Distinga alvos cercados por distratores próximos. Reduz o efeito de crowding que limita a leitura periférica.",
    icon: Grid2x2,
    focus: "Precisão visual",
    estimate: "4–9 min",
  },
]

export function getModuleBySlug(slug: string | undefined) {
  return TRAINING_MODULES.find((m) => m.slug === slug)
}
