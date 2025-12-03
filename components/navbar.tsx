import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="text-white font-semibold text-sm">L</span>
          </div>
          <span className="text-xl font-light tracking-tight">Lumin</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#features"
            className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
          >
            Características
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
          >
            Precios
          </Link>
          <Link
            href="#about"
            className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
          >
            Nosotros
          </Link>
        </div>

        <Link href="/login">
          <Button
            variant="default"
            className="font-light bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
          >
            Iniciar Sesión
          </Button>
        </Link>
      </div>
    </nav>
  )
}
