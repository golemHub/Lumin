import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Básico",
    price: "$119",
    period: "/mes",
    description: "Perfecto para pequeñas empresas que quieren comenzar a predecir su demanda.",
    features: [
      "Análisis de datos internos",
      "Predicciones de demanda básicas",
      "Reportes mensuales",
      "Hasta 1,000 productos",
      "Soporte por email",
      "1 usuario",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$289",
    period: "/mes",
    description: "Para empresas que necesitan insights avanzados con datos externos del mercado.",
    features: [
      "Todo lo del plan Básico",
      "Datos externos de mercado",
      "Demanda por zona geográfica",
      "Predicciones avanzadas con IA",
      "Reportes en tiempo real",
      "Productos ilimitados",
      "Soporte prioritario 24/7",
      "Hasta 10 usuarios",
      "API de integración",
    ],
    highlighted: true,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light mb-4">
            Planes que{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              se adaptan a ti
            </span>
          </h2>
          <p className="text-muted-foreground font-light max-w-2xl mx-auto">
            Elige el plan que mejor se ajuste a las necesidades de tu negocio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border transition-all ${
                plan.highlighted
                  ? "bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/30 shadow-xl scale-105"
                  : "bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/20"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-xs font-light">
                  Más popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-normal mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-light">{plan.price}</span>
                  <span className="text-muted-foreground font-light">{plan.period}</span>
                </div>
                <p className="text-sm font-light text-muted-foreground mt-3">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.highlighted ? "bg-primary/20" : "bg-muted"
                      }`}
                    >
                      <Check className={`w-3 h-3 ${plan.highlighted ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <span className="text-sm font-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/login">
                <Button
                  className={`w-full font-light ${
                    plan.highlighted ? "bg-gradient-to-r from-primary to-secondary hover:opacity-90" : ""
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  Comenzar prueba gratis
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
