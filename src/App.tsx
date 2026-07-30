import { Navigate, Route, Routes } from "react-router-dom"
import { AppShell } from "@/layout/app-shell"
import { DashboardPage } from "@/features/dashboard/dashboard-page"
import { TrainingPage } from "@/features/training/training-page"
import { ModulePage } from "@/features/training/module-page"
import { StatisticsPage } from "@/features/statistics/statistics-page"
import { SettingsPage } from "@/features/settings/settings-page"

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="training" element={<TrainingPage />} />
        <Route path="training/:moduleSlug" element={<ModulePage />} />
        <Route path="statistics" element={<StatisticsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
