import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter } from "lucide-react"

const inventoryItems = [
  { id: 1, name: "Producto A", sku: "SKU-001", stock: 150, minStock: 50, status: "ok" },
  { id: 2, name: "Producto B", sku: "SKU-002", stock: 45, minStock: 100, status: "low" },
  { id: 3, name: "Producto C", sku: "SKU-003", stock: 300, minStock: 80, status: "ok" },
  { id: 4, name: "Producto D", sku: "SKU-004", stock: 12, minStock: 50, status: "critical" },
  { id: 5, name: "Producto E", sku: "SKU-005", stock: 89, minStock: 40, status: "ok" },
]

export default function InventoryPage() {
  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light mb-2">Inventario</h1>
          <p className="text-muted-foreground font-light">Gestiona y monitorea tu stock de productos.</p>
        </div>
        <Button className="font-light bg-gradient-to-r from-primary to-secondary hover:opacity-90">
          Añadir producto
        </Button>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Buscar productos..." className="pl-10 font-light bg-background/50" />
            </div>
            <Button variant="outline" size="icon" className="font-light bg-transparent">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left text-sm font-normal text-muted-foreground py-3">Producto</th>
                <th className="text-left text-sm font-normal text-muted-foreground py-3">SKU</th>
                <th className="text-left text-sm font-normal text-muted-foreground py-3">Stock</th>
                <th className="text-left text-sm font-normal text-muted-foreground py-3">Stock Mínimo</th>
                <th className="text-left text-sm font-normal text-muted-foreground py-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {inventoryItems.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-border/30 last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-4 text-sm font-light">{item.name}</td>
                  <td className="py-4 text-sm font-light text-muted-foreground">{item.sku}</td>
                  <td className="py-4 text-sm font-light">{item.stock}</td>
                  <td className="py-4 text-sm font-light text-muted-foreground">{item.minStock}</td>
                  <td className="py-4">
                    <span
                      className={`text-xs font-light px-2 py-1 rounded-full ${
                        item.status === "critical"
                          ? "bg-red-500/10 text-red-500"
                          : item.status === "low"
                            ? "bg-orange-500/10 text-orange-500"
                            : "bg-green-500/10 text-green-500"
                      }`}
                    >
                      {item.status === "critical" ? "Crítico" : item.status === "low" ? "Bajo" : "OK"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
