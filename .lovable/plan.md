

## Plan: 100 Mock Leads + AI-Powered Agent Chat

### Overview
Two changes: (1) expand mock database from 20 to 100 leads, (2) replace the hardcoded question flow in AgentChat with a conversational AI model via Lovable AI Gateway + Supabase edge function.

---

### 1. Expand to 100 Mock Leads (`src/data/leads.ts`)

Add 80 new leads across all existing sectors plus new ones (Private Equity, Sports & Entertainment, Art & Collectibles, Insurance, Mining, Shipping, Media). Each lead follows the existing `Lead` interface. Varied tiers (Ultra High / High / Medium), locations (30+ cities globally), realistic wealth signals, education, and interests. IDs from "21" to "100".

---

### 2. Enable Lovable Cloud + Edge Function for AI Chat

**Infrastructure needed:**
- Enable Lovable Cloud (required for edge functions and LOVABLE_API_KEY)
- Create edge function `supabase/functions/agent-chat/index.ts`
- Update `supabase/config.toml` with function config

**Edge function (`supabase/functions/agent-chat/index.ts`):**
- Receives the conversation history + current database metadata (available sectors, locations, tiers)
- System prompt instructs the AI to act as a luxury HNWI prospecting assistant that asks intelligent follow-up questions in Spanish, understands the user's intent from free-text, and when it has enough info, returns a structured JSON with filters (`sector`, `location`, `tierLabel`, `minScore`) via tool calling
- Uses `google/gemini-3-flash-preview` model
- Non-streaming (simple invoke) since responses are short

**Tool calling schema for structured output:**
```json
{
  "name": "execute_search",
  "parameters": {
    "sector": "string | null",
    "location": "string | null", 
    "tierLabel": "Ultra High | High | Medium | null",
    "minScore": "number | null",
    "ready": "boolean"
  }
}
```

The AI decides when it has enough context and calls `execute_search` with `ready: true`. Until then, it returns conversational follow-up questions.

---

### 3. Rewrite AgentChat Component (`src/components/AgentChat.tsx`)

Replace the hardcoded step-by-step questions with a free-form AI conversation:

- Remove `QUESTIONS` array and `AgentState` step machine
- Keep the hero search box UI (unchanged)
- After user sends initial query, call the edge function with conversation history
- AI responds with either:
  - A follow-up question (rendered as agent message) — no preset option chips, user types freely
  - A search execution (tool call with filters) — triggers `filterLeads()` and passes results to parent
- Show typing indicator while waiting for AI response
- Keep the reset button and existing styling
- Fallback: if edge function fails, show error toast and allow retry

**Conversation flow example:**
```
User: "Busco family offices europeos con alto patrimonio"
AI: "Interesante. ¿Te interesan todos los Family Offices europeos o prefieres algún país en particular? También puedo filtrar por score RIT mínimo si tienes preferencia."
User: "Alemania y Suiza, score mínimo 85"
AI: [calls execute_search with sector="Family Office", location="europa", minScore=85]
→ Results displayed
```

---

### 4. Supabase Config (`supabase/config.toml`)

```toml
[functions.agent-chat]
verify_jwt = false
```

---

### Files Changed
1. `src/data/leads.ts` — Add 80 new leads (large file expansion)
2. `supabase/functions/agent-chat/index.ts` — New edge function with Lovable AI
3. `supabase/config.toml` — Function config
4. `src/components/AgentChat.tsx` — Rewrite to use AI conversation instead of hardcoded questions

### Prerequisites
- Enable Lovable Cloud for edge functions and LOVABLE_API_KEY

