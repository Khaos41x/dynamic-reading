import { RotateCcw } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SegmentedControl } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { SettingRow } from "./components/setting-row"
import { useTheme, type Theme } from "@/providers/theme-provider"
import { useSettings, type Difficulty } from "@/providers/settings-provider"

const THEME_OPTIONS = [
  { label: "Claro", value: "light" as const },
  { label: "Escuro", value: "dark" as const },
  { label: "Sistema", value: "system" as const },
]

const DIFFICULTY_OPTIONS = [
  { label: "Fácil", value: "easy" as const },
  { label: "Médio", value: "medium" as const },
  { label: "Difícil", value: "hard" as const },
]

export function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { settings, updateSetting, resetSettings } = useSettings()

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Ajustes"
        description="Personalize a aparência e calibre os parâmetros de treino ao seu ritmo."
        actions={
          <Button variant="secondary" size="sm" onClick={resetSettings}>
            <RotateCcw className="h-4 w-4" strokeWidth={2.2} />
            Restaurar
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Aparência</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <SettingRow
            title="Tema"
            description="Escolha entre claro, escuro ou acompanhar o sistema."
            control={
              <SegmentedControl<Theme>
                aria-label="Selecionar tema"
                options={THEME_OPTIONS}
                value={theme}
                onChange={setTheme}
              />
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Treino</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <SettingRow
            title="Dificuldade"
            description="Define a complexidade dos estímulos apresentados."
            control={
              <SegmentedControl<Difficulty>
                aria-label="Selecionar dificuldade"
                options={DIFFICULTY_OPTIONS}
                value={settings.difficulty}
                onChange={(v) => updateSetting("difficulty", v)}
              />
            }
          />
          <SettingRow
            stacked
            title="Velocidade de treino"
            description="Intervalo entre estímulos. Menor é mais rápido."
            control={
              <Slider
                min={200}
                max={1200}
                step={20}
                value={settings.trainingSpeed}
                onValueChange={(v) => updateSetting("trainingSpeed", v)}
                format={(v) => `${v} ms`}
              />
            }
          />
          <SettingRow
            stacked
            title="Tempo de exposição"
            description="Por quanto tempo cada estímulo permanece visível."
            control={
              <Slider
                min={60}
                max={600}
                step={10}
                value={settings.exposureTime}
                onValueChange={(v) => updateSetting("exposureTime", v)}
                format={(v) => `${v} ms`}
              />
            }
          />
          <SettingRow
            stacked
            title="Duração da sessão"
            description="Meta de tempo para cada sessão de treino."
            control={
              <Slider
                min={3}
                max={30}
                step={1}
                value={settings.sessionDuration}
                onValueChange={(v) => updateSetting("sessionDuration", v)}
                format={(v) => `${v} min`}
              />
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tipografia</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <SettingRow
            stacked
            title="Tamanho da fonte"
            description="Tamanho dos estímulos textuais durante o treino."
            control={
              <Slider
                min={24}
                max={96}
                step={2}
                value={settings.fontSize}
                onValueChange={(v) => updateSetting("fontSize", v)}
                format={(v) => `${v} px`}
              />
            }
          />
          <SettingRow
            stacked
            title="Espaçamento entre letras"
            description="Ajuste o crowding entre caracteres."
            control={
              <Slider
                min={0}
                max={0.5}
                step={0.01}
                value={settings.letterSpacing}
                onValueChange={(v) => updateSetting("letterSpacing", v)}
                format={(v) => `${v.toFixed(2)} em`}
              />
            }
          />
          <div className="pt-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Pré-visualização
            </p>
            <div className="flex min-h-24 items-center justify-center rounded-2xl bg-surface-muted p-6">
              <span
                className="font-semibold tracking-tight"
                style={{
                  fontSize: settings.fontSize,
                  letterSpacing: `${settings.letterSpacing}em`,
                }}
              >
                léxico
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
