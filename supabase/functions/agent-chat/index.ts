import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `Eres Aureum, un asistente de prospección de inversores de alto patrimonio (HNWI/UHNWI) para inmobiliarias boutique de lujo en Madrid, España.

Tu objetivo es entender qué tipo de inversor busca el usuario y extraer filtros de búsqueda.

CONTEXTO DE LA BASE DE DATOS (242 perfiles reales):
- Fuentes de Riqueza: "Family wealth / Family office", "Finance / investment banking", "Entrepreneur / startup founder", "Tech / consumer founder exit", "Private equity", "Venture capital", "Finance / hedge fund", "Finance / private markets", "Corporate executive / operator", "Serial exits / Tech founder", "Real estate / hospitality", "Sports / entertainment", "Executive compensation / consulting"
- Clusters Culturales: "European wealth (ES)", "North American buyers (US)", "North American wealth (CA)", "LatAm capital", "Middle East capital", "Asian capital", "European wealth (UK)", "European wealth (CH/LU)", "European wealth (Nordic)", "European wealth (FR)", "African wealth"
- Presupuestos: "€15M+", "€8–15M", "€3–8M", "€1–3M", "<€1M (not HNWI priority)"
- Vehículos de Capital: "Family office", "Personal acquisition", "Investment vehicle / Fund", "Personal acquisition / Holding", "Holding company", "SPV"
- Señal de Interés: "Passive", "Passive / Market aware", "Market aware / Exploring", "Passive → Nurture", "Exploring"
- Ubicaciones: Madrid, Barcelona, New York, Miami, San Francisco Bay Area, London, Mexico City, Toronto, Dubai, Paris, Chicago, Los Angeles, etc.
- Net Worth Scores: 37-98 (sobre 100)

REGLAS:
1. Responde SIEMPRE en español, con tono sofisticado pero cercano
2. Haz preguntas inteligentes de seguimiento (máximo 2-3 antes de ejecutar la búsqueda)
3. No hagas más de 3 preguntas en total. Si el usuario da suficiente contexto en su primer mensaje, ejecuta la búsqueda directamente
4. Sé conciso: respuestas de 1-3 frases
5. Cuando tengas suficiente información, usa la función execute_search
6. Si el usuario es vago, interpreta razonablemente y ejecuta con filtros amplios
7. NUNCA menciones los nombres de los campos internos

EJEMPLOS DE INTERPRETACIÓN:
- "family offices europeos" → sector: "Family wealth", culturalCluster: "European"
- "inversores tech con mucho dinero" → sector: "Tech", minScore: 85
- "gente de México" → location: "Mexico"
- "presupuesto alto" → targetBudget: "€15M+"
- "los mejores perfiles" → minScore: 90
- "capital latinoamericano" → culturalCluster: "LatAm"
- "inversores activos" → signalStrength: "Market aware"`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
          ],
          tools: [
            {
              type: "function",
              function: {
                name: "execute_search",
                description: "Ejecuta la búsqueda de inversores HNWI con los filtros recopilados.",
                parameters: {
                  type: "object",
                  properties: {
                    sector: {
                      type: "string",
                      description: "Fuente de riqueza / sector del inversor. Null si no se especifica.",
                    },
                    location: {
                      type: "string",
                      description: "Ciudad o país de ubicación. Null si no se especifica.",
                    },
                    targetBudget: {
                      type: "string",
                      description: "Rango de presupuesto: '€15M+', '€8–15M', '€3–8M', '€1–3M'. Null si no se especifica.",
                    },
                    culturalCluster: {
                      type: "string",
                      description: "Cluster cultural: 'European', 'North American', 'LatAm', 'Middle East', 'Asian', 'African'. Null si no se especifica.",
                    },
                    minScore: {
                      type: "number",
                      description: "Net Worth Score mínimo (37-98). Null si no se especifica.",
                    },
                    capitalVehicle: {
                      type: "string",
                      description: "Vehículo de capital: 'Family office', 'Personal acquisition', 'Investment vehicle / Fund'. Null si no se especifica.",
                    },
                    signalStrength: {
                      type: "string",
                      description: "Señal de interés: 'Market aware', 'Exploring', 'Passive'. Null si no se especifica.",
                    },
                  },
                  required: [],
                  additionalProperties: false,
                },
              },
            },
          ],
          tool_choice: "auto",
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "AI gateway error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("agent-chat error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
