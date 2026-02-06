# Finca La Carmelita - Landing Page

Landing page profesional y optimizada para reservas de Finca La Carmelita, desarrollada con Next.js App Router, TypeScript, Tailwind CSS, Material UI, Storybook y testing automatizado.

## 🚀 Stack Tecnológico

- **Next.js 14+** (App Router con React Server Components)
- **TypeScript** (strict mode)
- **Tailwind CSS** (estilos personalizados)
- **Material UI** (componentes UI)
- **Storybook** (documentación de componentes)
- **Testing**:
  - Jest + React Testing Library (unit e integration)
  - Playwright (E2E)

## 📁 Estructura del Proyecto

```
/app
  /layout.tsx              # Layout principal con metadata y fuentes
  /page.tsx                # Página principal
  /components
    /services              # Componentes de sección Servicios
    /stay                  # Componentes de sección Estadía
    /ui                    # Componentes reutilizables
  /styles
    /globals.css           # Estilos globales
  /lib
    /utils.ts              # Utilidades
    /constants.ts          # Constantes
/tests
  /unit                    # Tests unitarios
  /integration             # Tests de integración
  /e2e                     # Tests E2E
/stories                   # Stories de Storybook
/public                    # Assets estáticos
```

## 🎨 Identidad Visual

### Colores
- Verde suave: `#7BAE8C`
- Beige claro: `#F3EFEA`
- Marrón tierra: `#8B6F4E`
- Azul claro: `#CFE8EF`
- Blanco: `#FFFFFF`

### Tipografías
- Títulos: Montserrat
- Texto: Poppins

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar producción
npm start
```

## 🧪 Testing

```bash
# Tests unitarios e integración
npm test

# Tests en modo watch
npm run test:watch

# Coverage
npm run test:coverage

# Tests E2E con Playwright
npm run test:e2e

# Tests E2E con UI
npm run test:e2e:ui
```

## 📘 Storybook

```bash
# Ejecutar Storybook
npm run storybook

# Build de Storybook
npm run build-storybook
```

## 📱 Secciones

### Servicios
- Hero full-screen con imagen de fondo
- Cards de servicios (Cancha, Parqueadero, Baños)
- Información de horarios
- Precio destacado: $80.000 COP/hora
- CTAs a WhatsApp

### Estadía
- 5 habitaciones amuebladas (2 para 4 personas, 3 para 2 personas)
- Tarifas diferenciadas por edad
- Promociones y ofertas especiales
- Indicadores de escasez
- CTA final para reservas

## 🔧 Configuración

### Variables de Entorno

No se requieren variables de entorno para el funcionamiento básico. El número de WhatsApp está configurado en `app/lib/constants.ts`.

### WhatsApp

El número de WhatsApp configurado es: **+57 3013851608**

Todos los CTAs abren WhatsApp con mensajes predefinidos.

## ♿ Accesibilidad

- Etiquetas ARIA en elementos interactivos
- Navegación por teclado
- Contraste de colores adecuado
- Semántica HTML correcta

## 🚀 Optimizaciones

- React Server Components para mejor performance
- Next.js Image para optimización de imágenes
- Lazy loading donde corresponde
- Metadata SEO optimizada
- Scroll suave entre secciones

## 📄 Licencia

Este proyecto es privado y está desarrollado para Finca La Carmelita.
