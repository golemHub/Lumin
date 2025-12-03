"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, BarChart3, Package, TrendingUp, FileText, Settings, HelpCircle, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

const mainNavItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BarChart3, label: "Análisis", href: "/dashboard/analytics" },
  { icon: Package, label: "Inventario", href: "/dashboard/inventory" },
  { icon: TrendingUp, label: "Predicciones", href: "/dashboard/predictions" },
  { icon: FileText, label: "Reportes", href: "/dashboard/reports" },
]

const bottomNavItems = [
  { icon: Settings, label: "Configuración", href: "/dashboard/settings" },
  { icon: HelpCircle, label: "Ayuda", href: "/dashboard/help" },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="text-white font-semibold text-sm">L</span>
          </div>
          <span className="text-xl font-light tracking-tight text-sidebar-foreground">Lumin</span>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {mainNavItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-light transition-all",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50",
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom Navigation */}
      <div className="p-4 border-t border-sidebar-border">
        <ul className="space-y-1">
          {bottomNavItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-light text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all"
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-light text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all"
            >
              <LogOut className="w-5 h-5" />
              Cerrar sesión
            </Link>
          </li>
        </ul>

        {/* User */}
        <div className="mt-4 p-3 rounded-lg bg-sidebar-accent/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white text-xs font-semibold">U</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-normal text-sidebar-foreground truncate">Usuario Demo</p>
              <p className="text-xs font-light text-sidebar-foreground/60 truncate">demo@lumin.app</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
