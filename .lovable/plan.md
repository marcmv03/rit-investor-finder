

## Plan: Mostrar leads agrupados por búsqueda con contadores y enriquecimiento

### Situación actual
`PastSearches` ya muestra búsquedas de Supabase y al expandir carga leads con `ProspectTable` (que soporta enriquecimiento y scoring). Falta:
- Mostrar el **conteo de leads** por búsqueda en la vista colapsada
- **Realtime**: actualizar automáticamente cuando n8n inserta nuevos leads

### Cambios

**1. Migración: Habilitar Realtime en `leads`**
```sql
ALTER PUBLICATION supabase_realtime ADD TABLE public.leads;
```

**2. `src/components/PastSearches.tsx`**
- Fetch lead counts per search upfront usando una query agrupada:
  ```ts
  // Para cada search, contar leads
  const { data: counts } = await supabase
    .from("leads")
    .select("search_id")
  ```
  Luego agrupar client-side para obtener `{ [search_id]: count }`.
- Mostrar badge con "X perfiles" junto a cada búsqueda en la vista colapsada.
- Suscribirse a Realtime en `leads` (INSERT) para actualizar contadores y leads expandidos en tiempo real sin recargar.
- Cleanup del channel on unmount.

**3. Archivos modificados**

| Archivo | Cambio |
|---|---|
| Migración SQL | Habilitar realtime en `leads` |
| `PastSearches.tsx` | Conteo de leads por búsqueda, badge visual, suscripción Realtime |

