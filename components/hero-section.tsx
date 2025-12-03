import { Button } from "@/components/ui/button"
import { ArrowRight, BarChart3, TrendingUp, ShoppingCart } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">

            <h1 className="text-5xl lg:text-6xl font-light leading-tight text-balance">
              Predice tu demanda,{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-normal">
                optimiza tu negocio
              </span>
            </h1>

            <p className="text-lg font-light text-muted-foreground max-w-lg leading-relaxed">
              Análisis estadísticos avanzados y modelos de predicción que te indican cuándo vender, cuánto comprar y
              cuáles son tus artículos prioritarios.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/login">
                <Button
                  size="lg"
                  className="font-light bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
                >
                  Comenzar ahora
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="font-light bg-transparent">
                Ver demostración
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-2xl font-light text-foreground">+500</p>
                <p className="text-xs font-light text-muted-foreground">Empresas activas</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-light text-foreground">98%</p>
                <p className="text-xs font-light text-muted-foreground">Precisión</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-light text-foreground">30%</p>
                <p className="text-xs font-light text-muted-foreground">Ahorro promedio</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-6 shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-light text-sm text-muted-foreground">Predicción de ventas</h3>
                  <span className="text-xs font-light px-2 py-1 rounded-full bg-primary/10 text-primary">+23%</span>
                </div>

                <div className="h-48 flex items-end justify-between gap-2">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 85, 100, 88, 110].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/80 to-secondary/60 transition-all hover:opacity-80"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 rounded-lg bg-muted/50">
                    <BarChart3 className="w-5 h-5 text-primary mb-2" />
                    <p className="text-xs font-light text-muted-foreground">Ventas proyectadas</p>
                    <p className="text-lg font-light">$124,500</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <TrendingUp className="w-5 h-5 text-secondary mb-2" />
                    <p className="text-xs font-light text-muted-foreground">Crecimiento</p>
                    <p className="text-lg font-light">+18.2%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <ShoppingCart className="w-5 h-5 text-accent mb-2" />
                    <p className="text-xs font-light text-muted-foreground">Stock óptimo</p>
                    <p className="text-lg font-light">2,340</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
