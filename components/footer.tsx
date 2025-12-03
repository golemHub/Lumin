import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-semibold text-sm">L</span>
              </div>
              <span className="text-xl font-light tracking-tight">Lumin</span>
            </Link>
            <p className="text-sm font-light text-muted-foreground">
              Predicción inteligente de demanda para optimizar tu negocio.
            </p>
          </div>

          <div>
            <h4 className="font-normal mb-4">Producto</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
                >
                  Características
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
                >
                  Precios
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
                >
                  Integraciones
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-normal mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-normal mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
                >
                  Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors"
                >
                  Términos
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 mt-12 pt-8 text-center">
          <p className="text-sm font-light text-muted-foreground">© 2025 Lumin. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
