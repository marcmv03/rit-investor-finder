import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, company, title, location, linkedinUrl } = await req.json();
    const PERPLEXITY_API_KEY = Deno.env.get("PERPLEXITY_API_KEY");
    if (!PERPLEXITY_API_KEY) {
      throw new Error("PERPLEXITY_API_KEY is not configured");
    }

    const response = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${PERPLEXITY_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "sonar",
        messages: [
          {
            role: "system",
            content: `You are a wealth intelligence analyst. Given a person's name, company, and title, extract structured intelligence about them.
            
Return your response as a JSON object with these exact fields:
- wealthSignals: array of 3-5 specific wealth indicators (e.g. "Board member at Fortune 500", "Real estate portfolio in Monaco", "Art collection valued at $5M")
- education: string with their educational background (universities, degrees)
- interests: array of 3-5 interests/hobbies/philanthropic activities
- recentNews: array of 2-3 recent news items or professional milestones. For each news item, include the source URL at the end in the format: "Noticia text - https://source-url.com"
- aiSummary: 2-sentence summary of their wealth profile and investment potential for luxury real estate in Madrid, Spain

IMPORTANT: Do NOT include citation references like [1], [2], etc. in any field. Write clean text without reference markers.
Be specific and factual. If you cannot find specific information, provide reasonable inferences based on their role and company.
Always respond in Spanish.`,
          },
          {
            role: "user",
            content: `Research this person for luxury real estate prospecting. Make sure to check their LinkedIn profile for additional context.

Name: ${name}
Title: ${title}
Company: ${company}
Location: ${location}
LinkedIn: ${linkedinUrl}

Provide wealth intelligence in the specified JSON format.`,
          },
        ],
        temperature: 0.3,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Perplexity API error:", response.status, errorText);
      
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
      throw new Error(`Perplexity API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    // Try to parse JSON from the response
    let enrichedData;
    try {
      // Try to find JSON in the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        // Strip citation markers like [1], [2] from all string fields
        const stripCitations = (s: string) => s.replace(/\s*\[\d+\]/g, '');
        enrichedData = {
          ...parsed,
          wealthSignals: parsed.wealthSignals?.map(stripCitations) || [],
          education: stripCitations(parsed.education || ''),
          interests: parsed.interests?.map(stripCitations) || [],
          recentNews: parsed.recentNews?.map(stripCitations) || [],
          aiSummary: stripCitations(parsed.aiSummary || ''),
        };
      } else {
        throw new Error("No JSON found in response");
      }
    } catch {
      // Fallback: create structured data from text
      enrichedData = {
        wealthSignals: [`Ejecutivo en ${company}`, `Posición de liderazgo: ${title}`],
        education: "Información no disponible públicamente",
        interests: ["Inversiones", "Real estate", "Networking"],
        recentNews: [`Activo como ${title} en ${company}`],
        aiSummary: `${name} es ${title} en ${company}, con sede en ${location}. Perfil con potencial para inversión inmobiliaria de lujo en Madrid.`,
      };
    }

    return new Response(JSON.stringify(enrichedData), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("enrich-profile error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
