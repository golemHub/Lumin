"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GradientBlobs } from "@/components/gradient-blobs"
import { Upload, FileSpreadsheet, ArrowLeft, CheckCircle } from "lucide-react"

export default function UploadPage() {
  const router = useRouter()
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      setFile(droppedFile)
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleUpload = async () => {
    setIsUploading(true)
    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 1500))
    router.push("/dashboard")
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center">
      <GradientBlobs />

      <div className="relative z-10 w-full max-w-2xl mx-4">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm font-light text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Link>

        <div className="bg-card/70 backdrop-blur-md rounded-2xl border border-border/50 p-8 shadow-xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-4">
              <FileSpreadsheet className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-light mb-2">Sube tu libro de ventas</h1>
            <p className="text-sm font-light text-muted-foreground max-w-md mx-auto">
              Para comenzar a generar predicciones, necesitamos tu historial de ventas. Sube un archivo Excel o CSV con
              tus datos.
            </p>
          </div>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all ${
              isDragging
                ? "border-primary bg-primary/5"
                : file
                  ? "border-green-500 bg-green-500/5"
                  : "border-border hover:border-primary/50"
            }`}
          >
            {file ? (
              <div className="space-y-4">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                <div>
                  <p className="font-normal">{file.name}</p>
                  <p className="text-sm font-light text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setFile(null)} className="font-light">
                  Cambiar archivo
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto" />
                <div>
                  <p className="font-normal mb-1">Arrastra tu archivo aquí</p>
                  <p className="text-sm font-light text-muted-foreground">o haz clic para seleccionar</p>
                </div>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            )}
          </div>

          <div className="mt-6 p-4 rounded-lg bg-muted/50">
            <p className="text-xs font-light text-muted-foreground">
              <strong className="font-normal">Formatos aceptados:</strong> Excel (.xlsx, .xls) o CSV. Tu archivo debe
              contener columnas de fecha, producto y cantidad vendida.
            </p>
          </div>

          <Button
            onClick={handleUpload}
            disabled={!file || isUploading}
            className="w-full mt-6 font-light bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isUploading ? "Procesando..." : "Continuar al dashboard"}
          </Button>
        </div>
      </div>
    </main>
  )
}
