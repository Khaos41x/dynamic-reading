import { NavLink } from "react-router-dom"
import { Brain } from "lucide-react"
import { NAV_ITEMS } from "./navigation"
import { cn } from "@/lib/utils"

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface/60 px-4 py-6 backdrop-blur-xl lg:flex">
      <div className="flex items-center gap-2.5 px-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Brain className="h-5 w-5" strokeWidth={2.2} />
        </span>
        <span className="text-lg font-semibold tracking-[-0.02em]">Cognita</span>
      </div>

      <nav className="mt-8 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors duration-[180ms]",
                isActive
                  ? "bg-surface text-foreground shadow-soft"
                  : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
              )
            }
          >
            <item.icon className="h-5 w-5" strokeWidth={2} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-border bg-surface-muted/60 p-4">
        <p className="text-sm font-medium">Consistência gera resultado</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Sessões curtas e diárias superam maratonas ocasionais.
        </p>
      </div>
    </aside>
  )
}
