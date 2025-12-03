import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  TrendingDown,
  Package,
  DollarSign,
  ShoppingCart,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

const stats = [
  {
    title: "Ventas Proyectadas",
    value: "$124,500",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Productos Activos",
    value: "1,234",
    change: "+3.2%",
    trend: "up",
    icon: Package,
  },
  {
    title: "Stock Crítico",
    value: "23",
    change: "-5 items",
    trend: "down",
    icon: AlertTriangle,
  },
  {
    title: "Órdenes Pendientes",
    value: "89",
    change: "+8.1%",
    trend: "up",
    icon: ShoppingCart,
  },
]

const topProducts = [
  { name: "Producto A", sales: 1234, trend: 15.2 },
  { name: "Producto B", sales: 987, trend: 8.7 },
  { name: "Producto C", sales: 876, trend: -3.2 },
  { name: "Producto D", sales: 654, trend: 12.1 },
  { name: "Producto E", sales: 543, trend: -1.5 },
]

const predictions = [
  { product: "Producto A", currentStock: 150, recommended: 200, urgency: "alta" },
  { product: "Producto F", currentStock: 45, recommended: 120, urgency: "crítica" },
  { product: "Producto G", currentStock: 300, recommended: 280, urgency: "baja" },
]

export default function DashboardPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-light mb-2">Dashboard</h1>
        <p className="text-muted-foreground font-light">Bienvenido de vuelta. Aquí está el resumen de tu negocio.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-light text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-2xl font-light">{stat.value}</p>
                  <div
                    className={`flex items-center gap-1 mt-2 text-sm font-light ${
                      stat.trend === "up" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sales Chart Placeholder */}
        <Card className="lg:col-span-2 bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-normal">Predicción de Ventas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between gap-2 p-4">
              {[40, 65, 45, 80, 55, 90, 70, 95, 85, 100, 88, 110].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-sm bg-gradient-to-t from-primary/80 to-secondary/60 transition-all hover:opacity-80"
                    style={{ height: `${height * 2}px` }}
                  />
                  <span className="text-xs font-light text-muted-foreground">
                    {["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"][i]}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-normal">Productos Principales</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {topProducts.map((product, index) => (
                <li key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-light text-muted-foreground w-5">{index + 1}</span>
                    <span className="text-sm font-light">{product.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-light text-muted-foreground">{product.sales}</span>
                    <span
                      className={`text-xs font-light flex items-center ${
                        product.trend > 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {product.trend > 0 ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      {Math.abs(product.trend)}%
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="mt-6 bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-normal">Recomendaciones de Compra</CardTitle>
          <Button variant="outline" size="sm" className="font-light bg-transparent">
            Ver todas
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left text-sm font-normal text-muted-foreground py-3">Producto</th>
                  <th className="text-left text-sm font-normal text-muted-foreground py-3">Stock Actual</th>
                  <th className="text-left text-sm font-normal text-muted-foreground py-3">Recomendado</th>
                  <th className="text-left text-sm font-normal text-muted-foreground py-3">Urgencia</th>
                  <th className="text-right text-sm font-normal text-muted-foreground py-3">Acción</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((item, index) => (
                  <tr key={index} className="border-b border-border/30 last:border-0">
                    <td className="py-4 text-sm font-light">{item.product}</td>
                    <td className="py-4 text-sm font-light">{item.currentStock} unidades</td>
                    <td className="py-4 text-sm font-light">{item.recommended} unidades</td>
                    <td className="py-4">
                      <span
                        className={`text-xs font-light px-2 py-1 rounded-full ${
                          item.urgency === "crítica"
                            ? "bg-red-500/10 text-red-500"
                            : item.urgency === "alta"
                              ? "bg-orange-500/10 text-orange-500"
                              : "bg-green-500/10 text-green-500"
                        }`}
                      >
                        {item.urgency.charAt(0).toUpperCase() + item.urgency.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <Button variant="ghost" size="sm" className="font-light text-primary hover:text-primary/80">
                        Generar orden
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
