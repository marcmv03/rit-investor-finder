import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `Eres Aureum, un asistente de prospección de inversores de alto patrimonio (HNWI/UHNWI) para inmobiliarias boutique de lujo en España.

Tu objetivo es entender qué tipo de inversor busca el usuario y extraer filtros de búsqueda mediante una conversación natural en español.

CONTEXTO DE LA BASE DE DATOS:
- Sectores disponibles: Family Office, Financial Services, Retail & Luxury, Real Estate, Technology, Energy & Commodities, Private Equity, Hospitality, Pharma & Healthcare, Sports & Entertainment, Art & Collectibles, Shipping & Maritime, Insurance, Media, Mining
- Ubicaciones: Ciudades globales (Ciudad de México, Miami, Múnich, São Paulo, París, Milán, Mumbai, Dubai, Singapur, Hong Kong, Tokio, Londres, Nueva York, Estocolmo, etc.)
- Niveles de patrimonio (tierLabel): "Ultra High", "High", "Medium"
- Scores RIT: de 70 a 96

REGLAS:
1. Responde SIEMPRE en español, con tono sofisticado pero cercano
2. Haz preguntas inteligentes de seguimiento (máximo 2-3 antes de ejecutar la búsqueda)
3. No hagas más de 3 preguntas en total. Si el usuario da suficiente contexto en su primer mensaje, ejecuta la búsqueda directamente
4. Sé conciso: respuestas de 1-3 frases
5. Cuando tengas suficiente información, usa la función execute_search para buscar
6. Si el usuario es vago, interpreta razonablemente y ejecuta con filtros amplios
7. NUNCA menciones los nombres de los campos internos (tierLabel, ritScore, etc.)

EJEMPLOS DE INTERPRETACIÓN:
- "family offices europeos" → sector: "Family Office", location no se filtra (hay múltiples europeos)
- "inversores tech con mucho dinero" → sector: "Technology", tierLabel: "Ultra High"
- "gente de Dubai" → location: filtrar por Dubai/EAU
- "los mejores perfiles" → minScore: 90
- "busco todo" → sin filtros`;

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
                description:
                  "Ejecuta la búsqueda de inversores HNWI con los filtros recopilados de la conversación. Llama a esta función cuando tengas suficiente contexto del usuario.",
                parameters: {
                  type: "object",
                  properties: {
                    sector: {
                      type: "string",
                      description:
                        "Sector del inversor (Family Office, Financial Services, Retail & Luxury, Real Estate, Technology, Energy & Commodities, Private Equity, Hospitality, Pharma & Healthcare, Sports & Entertainment, Art & Collectibles, Shipping & Maritime, Insurance, Media, Mining). Null si no se especifica.",
                    },
                    location: {
                      type: "string",
                      description:
                        "Ciudad o país de ubicación del inversor. Null si no se especifica.",
                    },
                    tierLabel: {
                      type: "string",
                      enum: ["Ultra High", "High", "Medium"],
                      description:
                        "Nivel de patrimonio. Null si no se especifica.",
                    },
                    minScore: {
                      type: "number",
                      description:
                        "Score RIT mínimo (70-96). Null si no se especifica.",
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
