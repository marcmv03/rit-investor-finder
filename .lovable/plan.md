

## Plan: Añadir campos de enrichment (Intereses, Señales, Educación, Noticias)

### Cambios

**1. `src/data/leads.ts`** — Añadir 4 campos nuevos al interface `Lead` y datos mock para los 20 perfiles:

```typescript
interests: string[];        // "Real estate prime", "Arte contemporáneo", etc.
wealthSignals: string[];    // "Jet privado registrado", "Propiedad en Mónaco", etc.
education: string;          // "MBA Harvard Business School"
recentNews: string[];       // "Cerró ronda de $50M...", "Keynote en MIPIM 2025..."
```

Cada perfil tendrá datos coherentes con su sector y perfil.

**2. `src/components/ProspectTable.tsx`** — Reemplazar la grid de 4 columnas del detalle expandido por **6 secciones** (o reorganizar en 2 filas de 3):

- **Scoring RIT** (existente)
- **Clasificación** (existente, fusionado con zona de interés)
- **Intereses Principales** — Lista con bullets dorados
- **Señales de Alto Patrimonio** — Tags/badges con iconos (Crown, Gem, etc.)
- **Educación** — Icono GraduationCap + texto
- **Noticias Recientes** — Lista con icono Newspaper + fecha/texto
- **Justificación IA** (existente)

Layout: `grid-cols-3` con 2 filas para acomodar las 6-7 secciones en el panel expandido.

### Archivos afectados

| Archivo | Cambio |
|---|---|
| `src/data/leads.ts` | Añadir 4 campos al interface + datos mock |
| `src/components/ProspectTable.tsx` | Expandir detalle con las nuevas secciones |

