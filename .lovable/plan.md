

## Plan: Asegurar visibilidad de búsquedas y leads desde n8n

### Estado actual
- **1 búsqueda** en la tabla `searches` (query: "Madrid")
- **0 leads** en la tabla `leads` (n8n aún no ha insertado perfiles para esta búsqueda)
- n8n ya gestiona la creación de `searches` y la inserción de `leads` con `search_id`
- El componente `PastSearches` (pestaña Historial) consulta correctamente la tabla `searches` y debería mostrar el registro existente
- El componente `RecentLeads` no muestra nada porque `leads` está vacío

### Diagnóstico
La app debería estar funcionando — los RLS permiten lectura pública, las queries son correctas. Los posibles problemas son:

1. **Realtime no está habilitado** para las tablas `leads` y `searches` (la publicación `supabase_realtime` puede no incluirlas), por lo que los leads insertados por n8n no aparecen en tiempo real
2. El componente `RecentLeads` retorna `null` cuando no hay leads, lo cual es correcto pero puede confundir

### Cambios propuestos

**1. Habilitar Realtime en ambas tablas** (migración SQL)
```sql
ALTER PUBLICATION supabase_realtime ADD TABLE public.leads;
ALTER PUBLICATION supabase_realtime ADD TABLE public.searches;
```
Esto permite que cuando n8n inserte leads o búsquedas, la UI se actualice automáticamente sin recargar.

**2. `src/components/RecentLeads.tsx`** — Mostrar estado vacío informativo
En lugar de retornar `null` cuando no hay leads, mostrar un mensaje indicando que la base de datos está vacía, invitando a realizar una búsqueda.

**3. `src/components/PastSearches.tsx`** — Refrescar al volver a la pestaña
Añadir un mecanismo para que al cambiar a la pestaña de historial se refresquen las búsquedas (actualmente solo carga al montar el componente, no al volver a él).

**4. `src/pages/Index.tsx`** — Pasar key o trigger de refresco
Forzar re-mount de `PastSearches` cuando se cambia a la pestaña historial usando un `key` prop para asegurar datos frescos.

### Resultado
- Búsquedas creadas por n8n aparecen en Historial inmediatamente vía Realtime
- Leads insertados por n8n aparecen en la grid de "Base de datos activa" en tiempo real
- La pestaña Historial siempre muestra datos frescos al navegar a ella

