import { NavLink } from "react-router-dom"
import { NAV_ITEMS } from "./navigation"
import { cn } from "@/lib/utils"

export function MobileNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/80 backdrop-blur-xl lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around px-2 py-1.5">
        {NAV_ITEMS.map((item) => (
          <li key={item.to} className="flex-1">
            <NavLink
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium transition-colors duration-[180ms]",
                  isActive
                    ? "text-accent"
                    : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              <item.icon className="h-[22px] w-[22px]" strokeWidth={2} />
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
