import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, MessageCircle, Video, Mail } from "lucide-react"

const helpOptions = [
  {
    icon: BookOpen,
    title: "Documentación",
    description: "Guías completas y tutoriales para sacar el máximo provecho de Lumin.",
  },
  {
    icon: Video,
    title: "Video Tutoriales",
    description: "Aprende con videos paso a paso sobre cada funcionalidad.",
  },
  {
    icon: MessageCircle,
    title: "Chat en Vivo",
    description: "Habla con nuestro equipo de soporte en tiempo real.",
  },
  {
    icon: Mail,
    title: "Email de Soporte",
    description: "Envíanos un correo y te responderemos en menos de 24 horas.",
  },
]

export default function HelpPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-light mb-2">Centro de Ayuda</h1>
        <p className="text-muted-foreground font-light">Encuentra respuestas y obtén soporte cuando lo necesites.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
        {helpOptions.map((option, index) => (
          <Card
            key={index}
            className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all"
          >
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
                <option.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-normal mb-2">{option.title}</h3>
              <p className="text-sm font-light text-muted-foreground mb-4">{option.description}</p>
              <Button variant="outline" className="font-light bg-transparent">
                Acceder
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
