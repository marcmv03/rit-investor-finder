# Aureum Intelligence Terminal - Análisis de Arquitectura

## 1. Identidad y Propósito
**Aureum** es una terminal de inteligencia de mercado de acceso restringido, diseñada exclusivamente para el sector Real Estate de Lujo. 
- **Función Principal**: Puente de datos entre agencias inmobiliarias "Prime" y perfiles de alto patrimonio (HNWI/UHNWI).
- **Objetivo**: Facilitar el cierre de operaciones en activos residenciales y comerciales de escala global, operando de manera eficiente, discreta y con datos técnicos precisos.

## 2. Público Objetivo (User Persona)
- **Perfil**: Broker de Lujo o Director de Agencia.
- **Necesidades**: Gestión de activos "Off-Market", búsqueda de eficiencia, discreción y precisión técnica.
- **Experiencia Deseada**: Herramienta de trabajo táctica, similar a una terminal de Bloomberg o un software de análisis de fondos de inversión. Cero enfoque en marketing o diseño comercial tradicional.

## 3. ADN Visual (Core Design)
- **Concepto**: *Stealth Wealth* (Lujo Silencioso). Interfaz sobria, imponente y técnica.
- **Paleta de Colores**: Dark Mode absoluto.
  - Fondo: Negro puro (`#050505`)
  - Superficies: Gris grafito (`#121212`)
  - Bordes: 1px en gris oscuro (`#1F2937`)
- **Tipografía**: Alto contraste tipográfico.
  - Títulos/Secciones: Serif elegante (transmite estatus y tradición).
  - Datos/Cifras/Coordenadas: Monospace (transmite precisión y tecnicismo).
- **Geometría**: Estilo arquitectónico y estructurado. 
  - Radios de esquina mínimos (máximo 2px).
  - Sin elementos redondeados ni diseño "SaaS amigable".

## 4. Arquitectura Técnica (Current Stack)
Basado en la estructura del proyecto actual, la arquitectura tecnológica se compone de:

### Frontend
- **Framework**: React (con TypeScript)
- **Build Tool**: Vite (rápido y optimizado para desarrollo moderno)
- **Estilos**: TailwindCSS (utilizado para implementar el diseño estructurado y el *Dark Mode* estricto requerido).
- **Estructura de Carpetas (`src/`)**: 
  - `/components`: Componentes modulares y reutilizables bajo la estética *Stealth Wealth*.
  - `/pages`: Vistas y paneles principales de la terminal.
  - `/hooks`: Lógica reutilizable (estado, llamadas a API).
  - `/lib` / `/integrations`: Utilidades y configuración de servicios externos.
  - `/data`: Posible almacenamiento de constantes o mocks de datos estáticos de mercado.

### Backend / Backend-as-a-Service (BaaS)
- **Database & Auth**: Supabase (PostgreSQL, autenticación y base de datos en tiempo real para datos de activos off-market). Integrado vía el directorio `/supabase`.
- **Edge Functions**: (Dentro de `/supabase/functions`) para ejecutar lógica de negocio del lado del servidor de manera segura.

### Testing & Calidad
- **E2E Testing**: Playwright (`playwright.config.ts`), garantizando flujos críticos y cierre de operaciones sin errores.
- **Unit Testing**: Vitest (`vitest.config.ts`), para probar la lógica técnica y precisión de cálculos del mercado.
- **Linting**: ESLint y TypeScript strict mode (`tsconfig.json`), asegurando código estructurado y mantenible.

## Resumen
La arquitectura de **Aureum** está construida sobre un stack moderno y reactivo (React + Vite + Supabase), lo que permite manejar datos en tiempo real de forma segura y eficiente. Su implementación visual a través de TailwindCSS debe apegarse estrictamente al ADN *Stealth Wealth*, priorizando la función analítica, los datos crudos en tipografía monospace y un *Dark Mode* técnico sobre cualquier experiencia de usuario comercial tradicional.
