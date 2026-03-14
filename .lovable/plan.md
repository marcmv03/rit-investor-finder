

## Plan: Integrar n8n webhook + Supabase Realtime para búsqueda de leads

### Resumen
Cuando el usuario busque en el chat, la app enviará el query al webhook de n8n, que creará un registro en `searches` y sus `leads` asociados. La app escuchará en tiempo real la tabla `leads` para mostrar resultados conforme lleguen.

### 1. Crear tablas en Supabase (migración)
Las tablas `searches` y `leads` ya tienen schema definido pero no existen en el proyecto. Crear ambas con la estructura proporcionada:
- `searches`: id, query, created_at
- `leads`: id, search_id (FK), full_name, company, position, status, luxury_score, wealth_signals, education, revenue, linkedin_url, created_at, first_name, last_name, email, company_summary, company_size, location, main_interests, life_stage

Habilitar Realtime en `leads`:
```sql
ALTER PUBLICATION supabase_realtime ADD TABLE public.leads;
```

RLS: Políticas permisivas para lectura (select) a todos (anon + authenticated), ya que es una app interna sin auth por ahora.

### 2. Crear Edge Function `trigger-search`
Nueva función en `supabase/functions/trigger-search/index.ts` que:
- Recibe `{ query: string }` del frontend
- Inserta un registro en `searches` y obtiene el `search_id`
- Llama al webhook de n8n (`https://n8n.aesik.cloud/webhook/8233a360-06a2-4477-97e5-5a0d5e7bc413`) pasando `{ query, search_id }`
- Devuelve el `search_id` al frontend

Esto evita exponer la URL del webhook en el cliente.

### 3. Actualizar `AgentChat`
Modificar el flujo cuando el agente llama `execute_search`:
- En lugar de filtrar datos locales, invocar `trigger-search` con el query del usuario
- Guardar el `search_id` retornado
- Suscribirse a Realtime en `leads` filtrando por `search_id`
- Mostrar los leads conforme van llegando (status: pending → enriched)
- Tras un timeout o señal de completado, mostrar la tabla completa

### 4. Mapear schema DB → interfaz `Lead`
Crear función de mapeo `dbLeadToLead()` que convierta las columnas de la tabla `leads` al interface `Lead` existente:
- `full_name` → `name`
- `position` → `title`
- `luxury_score` → `netWorthScore`
- `wealth_signals` → parse como array
- `main_interests` → parse como array → `interests`
- `life_stage` → `lifeStage`
- Campos no presentes en DB (targetBudget, culturalCluster, etc.) → valores por defecto

### 5. Actualizar `ProspectTable` y componentes dependientes
- Mantener la misma UI pero aceptar leads mapeados desde DB
- El enrich/score sigue funcionando igual (edge functions existentes)
- Actualizar `PastSearches` para leer de la tabla `searches` + `leads` en vez de localStorage

### 6. Actualizar `Index.tsx`
- Pasar el `search_id` y gestionar el estado de suscripción Realtime
- Mostrar animación mientras llegan leads
- Completar cuando dejen de llegar leads (debounce ~5s sin nuevos inserts)

### Archivos a crear/modificar
- **Crear**: `supabase/functions/trigger-search/index.ts`
- **Modificar**: `src/components/AgentChat.tsx`, `src/pages/Index.tsx`, `src/data/leads.ts` (añadir mapper), `src/components/PastSearches.tsx`, `supabase/config.toml` (verify_jwt config)
- **Migración SQL**: Crear tablas + RLS + Realtime

