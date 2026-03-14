

## Plan: Animacion de busqueda contextual en el chat

### Contexto
El flujo del agente es conversacional: primero hace preguntas para confirmar criterios, y solo en cierto momento inicia la busqueda real. Necesitamos detectar cuando el agente esta "buscando" (vs simplemente respondiendo) y mostrar una animacion rica en lugar de los dots genericos.

### Enfoque
Detectar heuristicamente si la respuesta del agente contiene resultados de busqueda (tabla markdown, multiples perfiles) para distinguir entre "respuesta conversacional" y "busqueda en curso". Mientras `isTyping` es true, mostrar una animacion de busqueda estilizada si el usuario ya ha tenido al menos un intercambio previo (indicando que los criterios ya fueron confirmados).

### Cambios en `src/components/AgentChat.tsx`

1. **Nuevo estado `isSearching`**: booleano que se activa cuando se detecta que la conversacion ya tiene al menos 2 mensajes (1 ida y vuelta de confirmacion de criterios) y el usuario envia otro mensaje (presumiblemente confirmando la busqueda). Esto activa la animacion rica en lugar de los dots.

2. **Animacion de busqueda inline**: Reemplazar los dots por un card estilizado cuando `isSearching && isTyping`:
   - Icono `Loader2` girando con color gold
   - Texto "Buscando inversores..."
   - Barra de progreso indeterminada (CSS animation con `@keyframes` de izquierda a derecha en loop)
   - Estilo coherente con `ProcessAnimation` existente (bordes gold, fondo card)

3. **Mantener input visible siempre**: Eliminar `{!isTyping && ...}` del input. Dejarlo siempre visible pero con el boton deshabilitado durante `isTyping`.

4. **Logica de deteccion**:
   - `messages.length >= 2` (al menos una pregunta del agente ya respondida) → proxima peticion se considera busqueda
   - Se setea `isSearching = true` antes de llamar a `sendMessage`, y `false` al terminar
   - Si `isSearching` es false y `isTyping` es true, se muestran los dots normales (fase de preguntas)

### Resultado
- En la fase de preguntas: dots normales mientras el agente responde
- Cuando el usuario confirma criterios y lanza la busqueda: animacion rica con barra de progreso y texto "Buscando inversores..."
- Input siempre visible para preparar el siguiente mensaje

