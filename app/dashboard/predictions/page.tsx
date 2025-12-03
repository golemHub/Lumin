import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Calendar, TrendingUp } from "lucide-react"

export default function PredictionsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-light mb-2">Predicciones</h1>
        <p className="text-muted-foreground font-light">Modelos de predicción basados en tus datos históricos.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="p-6">
            <Sparkles className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-normal mb-2">Predicción IA</h3>
            <p className="text-sm font-light text-muted-foreground mb-4">
              Genera predicciones usando modelos de machine learning.
            </p>
            <Button className="w-full font-light bg-gradient-to-r from-primary to-secondary hover:opacity-90">
              Generar predicción
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-6">
            <Calendar className="w-8 h-8 text-secondary mb-4" />
            <h3 className="text-lg font-normal mb-2">Estacionalidad</h3>
            <p className="text-sm font-light text-muted-foreground mb-4">
              Analiza patrones estacionales en tus ventas.
            </p>
            <Button variant="outline" className="w-full font-light bg-transparent">
              Ver análisis
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-6">
            <TrendingUp className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-lg font-normal mb-2">Tendencias</h3>
            <p className="text-sm font-light text-muted-foreground mb-4">Identifica tendencias a largo plazo.</p>
            <Button variant="outline" className="w-full font-light bg-transparent">
              Explorar
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader>
          <CardTitle className="text-lg font-normal">Predicción Próximos 30 Días</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center border border-dashed border-border rounded-lg">
            <p className="text-muted-foreground font-light">Gráfico de predicción - Prototipo</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
