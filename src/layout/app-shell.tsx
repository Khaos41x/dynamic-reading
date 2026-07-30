import { Outlet, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { Brain } from "lucide-react"
import { Sidebar } from "./sidebar"
import { MobileNav } from "./mobile-nav"
import { ThemeToggle } from "@/components/theme-toggle"

export function AppShell() {
  const location = useLocation()

  return (
    <div className="flex min-h-dvh bg-background">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-surface/70 px-4 py-3 backdrop-blur-xl lg:hidden">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Brain className="h-[18px] w-[18px]" strokeWidth={2.2} />
            </span>
            <span className="font-semibold tracking-[-0.02em]">Cognita</span>
          </div>
          <ThemeToggle />
        </header>

        {/* Desktop floating theme toggle */}
        <div className="pointer-events-none absolute right-8 top-6 z-30 hidden lg:block">
          <div className="pointer-events-auto">
            <ThemeToggle />
          </div>
        </div>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <MobileNav />
    </div>
  )
}
