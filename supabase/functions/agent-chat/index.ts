import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const N8N_CHAT_URL =
  "https://n8n.aesik.cloud/webhook/a79c7940-2c32-4272-8af1-f030b714d0f1/chat";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, sessionId } = await req.json();

    if (!message || typeof message !== "string") {
      return new Response(
        JSON.stringify({ error: "message is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = {
      chatInput: message,
      sessionId: sessionId || crypto.randomUUID(),
    };
    console.log("Sending to n8n:", JSON.stringify(body));

    const response = await fetch(N8N_CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const responseText = await response.text();
    console.log("n8n response status:", response.status, "body:", responseText);

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: "n8n chat error", detail: responseText, status: response.status }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    let output = "";
    try {
      const data = JSON.parse(responseText);
      output = Array.isArray(data) ? data[0]?.output : data?.output || data?.text || JSON.stringify(data);
    } catch {
      output = responseText;
    }

    return new Response(
      JSON.stringify({ output: output || "" }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (e) {
    console.error("agent-chat error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
