import { useState, useRef, useEffect } from "react";
import { Search, ArrowRight, RotateCcw } from "lucide-react";
import { filterLeads, type Lead } from "@/data/leads";

interface Message {
  role: "agent" | "user";
  content: string;
}

interface AgentState {
  step: number;
  sector?: string;
  location?: string;
  tierLabel?: string;
  minScore?: number;
}

const QUESTIONS: { key: keyof AgentState; text: string; options: string[] }[] = [
  {
    key: "sector",
    text: "¿En qué sector te gustaría buscar?",
    options: ["Family Office", "Financial Services", "Retail & Luxury", "Real Estate", "Technology", "Energy & Commodities", "Todos"],
  },
  {
    key: "location",
    text: "¿Desde qué región prefieres que operen?",
    options: ["Europa", "Norteamérica", "Latinoamérica", "Medio Oriente", "Asia", "Cualquiera"],
  },
  {
    key: "tierLabel",
    text: "¿Qué nivel de patrimonio buscas?",
    options: ["Ultra High", "High", "Medium", "Cualquiera"],
  },
  {
    key: "minScore",
    text: "¿Cuál es el score RIT mínimo?",
    options: ["90+ (Solo top)", "80+ (Alta calidad)", "70+ (Amplio)", "Sin mínimo"],
  },
];

const locationMap: Record<string, string> = {
  Europa: "europa", Norteamérica: "usa", Latinoamérica: "", "Medio Oriente": "dubai", Asia: "", Cualquiera: "",
};

interface AgentChatProps {
  onResultsFound: (leads: Lead[], filters?: Record<string, any>) => void;
  onReset?: () => void;
}

const AgentChat = ({ onResultsFound, onReset }: AgentChatProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [state, setState] = useState<AgentState>({ step: -1 });
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [searchComplete, setSearchComplete] = useState(false);
  const [started, setStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addAgentMessage = (text: string) =>
    new Promise<void>((resolve) => {
      setIsTyping(true);
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: "agent", content: text }]);
        setIsTyping(false);
        resolve();
      }, 500 + Math.random() * 300);
    });

  const startAgent = async (initialQuery?: string) => {
    setStarted(true);
    if (initialQuery) {
      setMessages([{ role: "user", content: initialQuery }]);
      await addAgentMessage("Perfecto, vamos a refinar tu búsqueda.");
    }
    setState({ step: 0 });
    await addAgentMessage(QUESTIONS[0].text);
  };

  const handleOptionClick = async (option: string) => {
    if (searchComplete) return;
    setMessages((prev) => [...prev, { role: "user", content: option }]);

    const currentQ = QUESTIONS[state.step];
    const newState = { ...state };

    if (currentQ.key === "sector") newState.sector = option === "Todos" ? undefined : option;
    else if (currentQ.key === "location") newState.location = option === "Cualquiera" ? undefined : locationMap[option] || option.toLowerCase();
    else if (currentQ.key === "tierLabel") newState.tierLabel = option === "Cualquiera" ? undefined : option;
    else if (currentQ.key === "minScore") {
      if (option.startsWith("90")) newState.minScore = 90;
      else if (option.startsWith("80")) newState.minScore = 80;
      else if (option.startsWith("70")) newState.minScore = 70;
      else newState.minScore = undefined;
    }

    newState.step = state.step + 1;
    setState(newState);

    if (newState.step < QUESTIONS.length) {
      await addAgentMessage(QUESTIONS[newState.step].text);
    } else {
      await addAgentMessage("Buscando perfiles en la base de datos…");
      setTimeout(async () => {
        const results = filterLeads({
          sector: newState.sector, location: newState.location,
          tierLabel: newState.tierLabel as any, minScore: newState.minScore,
        });
        if (results.length > 0) {
          await addAgentMessage(`**${results.length} inversores** encontrados.`);
          setSearchComplete(true);
          onResultsFound(results, { sector: newState.sector, location: newState.location, tierLabel: newState.tierLabel, minScore: newState.minScore });
        } else {
          const broad = filterLeads({ sector: newState.sector, minScore: newState.minScore ? newState.minScore - 10 : undefined });
          if (broad.length > 0) {
            await addAgentMessage(`Criterios ampliados: **${broad.length} inversores** relevantes.`);
            setSearchComplete(true);
            onResultsFound(broad, { sector: newState.sector, minScore: newState.minScore });
          } else {
            const { searchDatabase } = await import("@/data/leads");
            await addAgentMessage("Mostrando toda la base de datos.");
            setSearchComplete(true);
            onResultsFound(searchDatabase, {});
          }
        }
      }, 1000);
    }
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    if (!started) {
      startAgent(inputValue.trim());
      setInputValue("");
      return;
    }
    if (searchComplete || state.step < 0) return;
    handleOptionClick(inputValue.trim());
    setInputValue("");
  };

  const currentQuestion = state.step >= 0 && state.step < QUESTIONS.length ? QUESTIONS[state.step] : null;

  // ── Hero search box (not started) ──
  if (!started) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4">
        {/* Large search input */}
        <div className="relative group">
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-transparent via-[hsl(var(--gold)/0.15)] to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500" />
          <div className="relative flex items-center rounded-2xl bg-card border border-border/80 overflow-hidden transition-all duration-300 group-focus-within:border-[hsl(var(--gold-dim))] group-focus-within:shadow-[0_0_60px_hsl(var(--gold)/0.06)]">
            <Search className="h-5 w-5 text-muted-foreground ml-6 flex-shrink-0" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Buscar inversores HNWI por sector, región, patrimonio…"
              className="flex-1 bg-transparent border-none px-4 py-6 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              onClick={handleSend}
              className="mr-4 h-10 w-10 rounded-xl gold-gradient flex items-center justify-center text-primary-foreground hover:opacity-90 transition-opacity flex-shrink-0"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Suggestions */}
        <div className="flex flex-wrap gap-2 mt-5 justify-center">
          {[
            "Family Offices en Europa",
            "UHNW inversores Real Estate",
            "Financial Services Norteamérica",
            "Tech investors Asia",
          ].map((s) => (
            <button
              key={s}
              onClick={() => startAgent(s)}
              className="text-[11px] text-muted-foreground border border-border/50 rounded-full px-4 py-1.5 hover:border-[hsl(var(--gold-dim)/0.4)] hover:text-foreground transition-all duration-200"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ── Conversation flow (inline, no card wrapper) ──
  return (
    <div className="w-full max-w-3xl mx-auto px-4 animate-fade-in">
      {/* Conversation thread */}
      <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
        {messages.map((msg, i) => (
          <div key={i} className={`flex animate-fade-in ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] ${
              msg.role === "user"
                ? "rounded-2xl rounded-br-md bg-[hsl(var(--gold)/0.08)] border border-[hsl(var(--gold)/0.12)] px-5 py-3"
                : "rounded-2xl rounded-bl-md bg-secondary/40 border border-border/40 px-5 py-3"
            }`}>
              <p className="text-[13px] leading-relaxed text-foreground">
                {msg.content.split("**").map((part, j) =>
                  j % 2 === 1
                    ? <strong key={j} className="text-gold font-semibold">{part}</strong>
                    : <span key={j}>{part}</span>
                )}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="rounded-2xl rounded-bl-md bg-secondary/40 border border-border/40 px-5 py-3">
              <div className="flex gap-1.5 items-center h-5">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Options */}
      {!searchComplete && currentQuestion && !isTyping && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {currentQuestion.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleOptionClick(opt)}
                className="rounded-full border border-border/60 bg-card/60 px-4 py-2 text-xs text-secondary-foreground hover:text-foreground hover:border-[hsl(var(--gold-dim)/0.5)] hover:bg-card transition-all duration-200"
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Escribe tu respuesta…"
              className="flex-1 rounded-xl bg-card border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[hsl(var(--gold-dim))] transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="rounded-xl gold-gradient px-4 py-3 text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Reset */}
      {searchComplete && onReset && (
        <button onClick={onReset} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold transition-colors mt-2">
          <RotateCcw className="h-3 w-3" /> Nueva búsqueda
        </button>
      )}
    </div>
  );
};

export default AgentChat;
