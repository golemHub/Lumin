# Lumin – Prototipo de Plataforma SaaS de Predicción de Demanda

Este repositorio contiene el **prototipo del SaaS "Lumin"**, una plataforma diseñada para realizar **análisis estadísticos avanzados**, generar **modelos predictivos de demanda** y entregar información accionable para la gestión inteligente de inventario.

Este prototipo incluye:
- Una **landing page** estilo *Gradient Blobs*.
- Tipografía moderna y delgada acorde al estilo visual.
- Flujo de navegación básico (sin funcionalidad real): Landing → Login → App.
- Un **login de prueba** (permite ingresar sin credenciales).
- Una página que solicita cargar un archivo para simular el "libro de ventas".
- Un **sidebar** y layout base de la aplicación.

Este proyecto es puramente visual y de navegación; **no incluye lógica de backend, procesamiento de archivos ni modelos predictivos reales**.

---

## 🎯 Objetivo del Proyecto

Lumin busca entregar a empresas información clave para responder:
- **¿Qué productos se venderán próximamente?**
- **¿Cuándo se venderán?**
- **¿Cuánto hay que comprar para evitar quiebres de stock?**
- **¿Qué artículos son prioridad por su rotación o aporte?**

Además, Lumin ofrecerá dos planes:

### 🟧 Plan Básico
Utiliza únicamente datos propios de la empresa:
- Historial de ventas
- Estacionalidad interna
- Rotación por categoría o SKU
- Ciclos de reposición

### 🟪 Plan Pro
Incluye todo lo del básico + fuentes externas:
- Demanda de la zona
- Tendencias del mercado
- Estacionalidad global
- Comportamiento poblacional

Estos datos permiten generar modelos más robustos y precisos.

---

## 🖥️ Contenidos del Prototipo

### 1. **Landing Page — Estilo Gradient Blobs**
- Mezcla de **naranjos**, **morados** y tonos suaves.
- Call to Action destacado.
- Sección de beneficios.
- Footer simple.
- Botón "Iniciar sesión" en la navbar.

### 2. **Página de Login**
- Diseño limpio con Gradient Blobs.
- Indica claramente: "Modo de prueba — Entrar sin credenciales".
- Botón para acceder directamente.

### 3. **Página de Carga de Archivo (Libro de Ventas)**
- Pantalla inicial de la app.
- Un mensaje solicita subir cualquier archivo.
- Al cargarlo se muestra una página principal ficticia.

### 4. **Layout con Sidebar + Página Principal**
- Sidebar navegable:
  - Dashboard  
  - Productos  
  - Predicciones  
  - Configuración  
- Área principal con contenido placeholder.

### 5. **Sin Funcionalidad Real**
El prototipo es **solo UI/Frontend**, sin operaciones reales.

---

## 🧩 Tecnologías Utilizadas
- **Next.js 14+ (App Router)**
- **React**
- **Tailwind CSS**
- Estilo visual: *Gradient Blobs*
- Tipografía sugerida: **Hubot Sans / Spline Sans / Outfit** (ligeras y modernas)

---

## 🚀 Cómo Ejecutarlo

```bash
npm install
npm run dev
```

Luego abre:
```bash
http://localhost:3000
```

---

## 📝 Notas Importantes
- Todo está diseñado para prototipar la experiencia visual.
- Ninguna acción genera cálculos reales.
- El sistema final deberá integrar un backend con modelos predictivos."# Lumin" 
