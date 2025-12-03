import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SettingsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-light mb-2">Configuración</h1>
        <p className="text-muted-foreground font-light">Administra la configuración de tu cuenta y preferencias.</p>
      </div>

      <div className="max-w-2xl space-y-6">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-normal">Perfil de Empresa</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-light">Nombre de la empresa</Label>
              <Input defaultValue="Mi Empresa S.A." className="font-light bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-light">Email de contacto</Label>
              <Input defaultValue="contacto@miempresa.com" className="font-light bg-background/50" />
            </div>
            <Button className="font-light bg-gradient-to-r from-primary to-secondary hover:opacity-90">
              Guardar cambios
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-normal">Plan Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
              <div>
                <p className="font-normal">Plan Pro</p>
                <p className="text-sm font-light text-muted-foreground">$149/mes - Incluye datos externos</p>
              </div>
              <Button variant="outline" className="font-light bg-transparent">
                Cambiar plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
