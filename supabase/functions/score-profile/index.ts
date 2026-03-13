import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `Eres un analista de inversión inmobiliaria de lujo en Madrid, España. Tu trabajo es evaluar el potencial de un inversor HNWI para la compra de propiedades premium.

Debes analizar los datos del perfil y generar un scoring RIT (Relevance, Intention, Tier) basado en:

RELEVANCE (0-100): ¿Qué tan relevante es este perfil como comprador de real estate de lujo?
- Alto: Family office, fondos de inversión, entrepreneurs post-exit con alta liquidez
- Medio: Ejecutivos corporativos con compensación alta, VCs
- Bajo: Perfiles junior, startups tempranas sin revenue

INTENTION (0-100): ¿Qué intención de compra muestra hacia Madrid?
- Alto: Ya vive en Madrid, señal de exploración activa, motivación clara de relocalización
- Medio: Interés pasivo, diversificación de capital
- Bajo: Sin conexión aparente con Madrid/España

TIER (0-100): ¿Cuál es su capacidad patrimonial?
- >90: UHNWI confirmado, presupuesto €15M+, family office
- 75-90: HNWI, presupuesto €3-15M, fondos de inversión
- <75: HNW medio, presupuesto <€3M

Usa la función score_profile para devolver los resultados estructurados.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { lead, enrichedData } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const profileDescription = `
Nombre: ${lead.name}
Título: ${lead.title}
Empresa: ${lead.company}
Ubicación: ${lead.location}
Net Worth Score: ${lead.netWorthScore}/100
Fuente de Riqueza: ${lead.sourceOfWealth}
Cluster Cultural: ${lead.culturalCluster}
Vehículo de Capital: ${lead.capitalVehicle}
Etapa Vital: ${lead.lifeStage}
Motivación Madrid: ${lead.motivationMadrid}
Perfil de Propiedad: ${lead.propertyProfileFit}
Presupuesto Objetivo: ${lead.targetBudget}
Zonas Preferidas: ${lead.preferredZones}
Señal de Interés: ${lead.signalStrength}
Punto de Entrada: ${lead.entryPoint}

DATOS ENRIQUECIDOS:
Señales de Riqueza: ${enrichedData?.wealthSignals?.join(", ") || "N/A"}
Educación: ${enrichedData?.education || "N/A"}
Intereses: ${enrichedData?.interests?.join(", ") || "N/A"}
Noticias Recientes: ${enrichedData?.recentNews?.join(", ") || "N/A"}
Resumen IA: ${enrichedData?.aiSummary || "N/A"}`;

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
            { role: "user", content: `Evalúa este perfil de inversor HNWI:\n${profileDescription}` },
          ],
          tools: [
            {
              type: "function",
              function: {
                name: "score_profile",
                description: "Devuelve el scoring RIT estructurado del perfil",
                parameters: {
                  type: "object",
                  properties: {
                    relevance: {
                      type: "number",
                      description: "Score de relevancia (0-100)",
                    },
                    intention: {
                      type: "number",
                      description: "Score de intención de compra (0-100)",
                    },
                    tier: {
                      type: "number",
                      description: "Score de tier patrimonial (0-100)",
                    },
                    ritScore: {
                      type: "number",
                      description: "Score RIT global (media ponderada: relevance*0.3 + intention*0.35 + tier*0.35)",
                    },
                    tierLabel: {
                      type: "string",
                      enum: ["Ultra High", "High", "Medium"],
                      description: "Etiqueta del tier",
                    },
                    aiSummary: {
                      type: "string",
                      description: "Justificación del scoring en 2 frases en español",
                    },
                  },
                  required: ["relevance", "intention", "tier", "ritScore", "tierLabel", "aiSummary"],
                  additionalProperties: false,
                },
              },
            },
          ],
          tool_choice: { type: "function", function: { name: "score_profile" } },
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded" }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required" }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];

    if (toolCall?.function?.name === "score_profile") {
      const scoring = JSON.parse(toolCall.function.arguments);
      return new Response(JSON.stringify(scoring), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Fallback scoring based on net worth score
    const nws = lead.netWorthScore || 50;
    const fallback = {
      relevance: Math.min(100, nws + 10),
      intention: Math.min(100, nws - 5),
      tier: nws,
      ritScore: nws,
      tierLabel: nws >= 90 ? "Ultra High" : nws >= 70 ? "High" : "Medium",
      aiSummary: `Perfil evaluado con score ${nws}/100 basado en datos disponibles. Se recomienda verificación adicional.`,
    };

    return new Response(JSON.stringify(fallback), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("score-profile error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
