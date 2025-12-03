import { BarChart3, Brain, Database, Globe, LineChart, Shield } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "IA Predictiva",
    description: "Algoritmos avanzados que aprenden de tus datos para predecir la demanda con alta precisión.",
  },
  {
    icon: LineChart,
    title: "Análisis en Tiempo Real",
    description: "Monitorea tus métricas y recibe alertas cuando detectamos cambios importantes.",
  },
  {
    icon: Database,
    title: "Integración de Datos",
    description: "Conecta tu sistema de ventas y obtén insights automáticos de tu inventario.",
  },
  {
    icon: Globe,
    title: "Datos Externos",
    description: "Incorpora información del mercado y tendencias de tu zona para mayor precisión.",
  },
  {
    icon: BarChart3,
    title: "Reportes Detallados",
    description: "Genera informes personalizados sobre productos prioritarios y tendencias.",
  },
  {
    icon: Shield,
    title: "Seguridad Total",
    description: "Tus datos están protegidos con encriptación de nivel empresarial.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light mb-4">
            Todo lo que necesitas para{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              optimizar tu inventario
            </span>
          </h2>
          <p className="text-muted-foreground font-light max-w-2xl mx-auto">
            Herramientas poderosas diseñadas para ayudarte a tomar mejores decisiones de compra y venta.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-normal mb-2">{feature.title}</h3>
              <p className="text-sm font-light text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
