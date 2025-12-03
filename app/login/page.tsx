"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GradientBlobs } from "@/components/gradient-blobs"
import { ArrowLeft, Info } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Prototype: redirect without validation
    router.push("/upload")
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center">
      <GradientBlobs />

      <div className="relative z-10 w-full max-w-md mx-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-light text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <div className="bg-card/70 backdrop-blur-md rounded-2xl border border-border/50 p-8 shadow-xl">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-semibold">L</span>
              </div>
              <span className="text-2xl font-light tracking-tight">Lumin</span>
            </Link>
            <h1 className="text-2xl font-light mb-2">Bienvenido de vuelta</h1>
            <p className="text-sm font-light text-muted-foreground">Ingresa a tu cuenta para continuar</p>
          </div>

          {/* Prototype notice */}
          <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20 mb-6">
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-normal text-primary">Modo de prueba</p>
              <p className="text-xs font-light text-primary/80">
                Este es un prototipo. Puedes ingresar sin credenciales haciendo clic en el botón de iniciar sesión.
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-light">
                Correo electrónico
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="font-light bg-background/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-light">
                Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="font-light bg-background/50"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-xs font-light text-muted-foreground">Recordarme</span>
              </label>
              <Link href="#" className="text-xs font-light text-primary hover:underline">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full font-light bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
            >
              Iniciar sesión
            </Button>
          </form>

          <p className="text-center text-sm font-light text-muted-foreground mt-6">
            ¿No tienes una cuenta?{" "}
            <Link href="#" className="text-primary hover:underline">
              Regístrate gratis
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
