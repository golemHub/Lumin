import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Calendar } from "lucide-react"

const reports = [
  { name: "Reporte Mensual - Noviembre 2024", date: "01/12/2024", type: "Mensual" },
  { name: "Análisis de Inventario Q4", date: "28/11/2024", type: "Trimestral" },
  { name: "Predicción de Demanda Diciembre", date: "25/11/2024", type: "Predicción" },
  { name: "Reporte Mensual - Octubre 2024", date: "01/11/2024", type: "Mensual" },
]

export default function ReportsPage() {
  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light mb-2">Reportes</h1>
          <p className="text-muted-foreground font-light">Genera y descarga reportes detallados de tu negocio.</p>
        </div>
        <Button className="font-light bg-gradient-to-r from-primary to-secondary hover:opacity-90">
          <FileText className="w-4 h-4 mr-2" />
          Nuevo reporte
        </Button>
      </div>

      <div className="space-y-4">
        {reports.map((report, index) => (
          <Card
            key={index}
            className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all"
          >
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-normal">{report.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs font-light text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {report.date}
                    </span>
                    <span className="text-xs font-light px-2 py-0.5 rounded-full bg-secondary/10 text-secondary">
                      {report.type}
                    </span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="font-light">
                <Download className="w-4 h-4 mr-2" />
                Descargar
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
