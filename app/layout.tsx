import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

import { Geist } from "next/font/google"

const geist = Geist({
  subsets: ["latin"],
  weight: ["100", "400", "700", "900"],
})


export const metadata: Metadata = {
  title: "Lumin - Predicción Inteligente de Demanda",
  description: "Análisis estadísticos y modelos de predicción de demanda para tu negocio",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        {/* CARGA RÁPIDA DE GEIST DESDE GOOGLE FONTS */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${geist.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
