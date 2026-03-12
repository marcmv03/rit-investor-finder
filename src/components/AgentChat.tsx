import { useState, useRef, useEffect } from "react";
import { Search, Sparkles, ArrowRight, RotateCcw } from "lucide-react";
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
    text: "¿En qué sector te gustaría buscar inversores?",
    options: ["Family Office", "Financial Services", "Retail & Luxury", "Real Estate", "Technology", "Energy & Commodities", "Todos"],
  },
  {
    key: "location",
    text: "¿Desde qué región geográfica prefieres que operen?",
    options: ["Europa", "Norteamérica", "Latinoamérica", "Medio Oriente", "Asia", "Cualquiera"],
  },
  {
    key: "tierLabel",
    text: "¿Qué nivel de patrimonio buscas?",
    options: ["Ultra High", "High", "Medium", "Cualquiera"],
  },
  {
    key: "minScore",
    text: "¿Cuál es el score RIT mínimo aceptable?",
    options: ["90+ (Solo top)", "80+ (Alta calidad)", "70+ (Amplio)", "Sin mínimo"],
  },
];

const locationMap: Record<string, string> = {
  Europa: "europa",
  Norteamérica: "usa",
  Latinoamérica: "",
  "Medio Oriente": "dubai",
  Asia: "",
  Cualquiera: "",
};

interface AgentChatProps {
  onResultsFound: (leads: Lead[]) => void;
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

  const startAgent = async () => {
    setStarted(true);
    await addAgentMessage("Bienvenido. Voy a encontrar los inversores HNWI ideales para ti.");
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
      await addAgentMessage("Analizando base de datos de inversores…");
      setTimeout(async () => {
        const results = filterLeads({
          sector: newState.sector,
          location: newState.location,
          tierLabel: newState.tierLabel as any,
          minScore: newState.minScore,
        });
        if (results.length > 0) {
          await addAgentMessage(`He encontrado **${results.length} inversores** que coinciden con tu perfil ideal.`);
          setSearchComplete(true);
          onResultsFound(results);
        } else {
          const broad = filterLeads({ sector: newState.sector, minScore: newState.minScore ? newState.minScore - 10 : undefined });
          if (broad.length > 0) {
            await addAgentMessage(`Ampliando criterios: **${broad.length} inversores** relevantes encontrados.`);
            setSearchComplete(true);
            onResultsFound(broad);
          } else {
            const { searchDatabase } = await import("@/data/leads");
            await addAgentMessage("Mostrando toda la base de datos para explorar.");
            setSearchComplete(true);
            onResultsFound(searchDatabase);
          }
        }
      }, 1000);
    }
  };

  const handleSend = () => {
    if (!inputValue.trim() || searchComplete || state.step < 0) return;
    handleOptionClick(inputValue.trim());
    setInputValue("");
  };

  const currentQuestion = state.step >= 0 && state.step < QUESTIONS.length ? QUESTIONS[state.step] : null;

  // ── Initial search box state ──
  if (!started) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div
          onClick={startAgent}
          className="group cursor-pointer rounded-2xl border border-border bg-card/60 backdrop-blur-xl px-6 py-5 flex items-center gap-4 transition-all duration-300 hover:border-gold-dim/40 hover:shadow-[0_0_40px_hsl(43_72%_55%/0.08)]"
        >
          <div className="h-11 w-11 rounded-xl gold-gradient flex items-center justify-center flex-shrink-0 shadow-lg">
            <Search className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <p className="text-foreground text-sm font-medium">Buscar inversores HNWI…</p>
            <p className="text-muted-foreground text-xs mt-0.5">Prospección asistida por IA</p>
          </div>
          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-gold transition-colors" />
        </div>

        {/* Quick suggestions */}
        <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {["Family Offices en Europa", "UHNW Real Estate", "Tech investors Asia"].map((s) => (
            <span key={s} className="text-[11px] text-muted-foreground border border-border/60 rounded-full px-3 py-1 hover:border-gold-dim/30 hover:text-foreground cursor-pointer transition-all" onClick={startAgent}>
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  }

  // ── Active conversation ──
  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="rounded-2xl border border-border bg-card/40 backdrop-blur-xl overflow-hidden shadow-[0_8px_60px_hsl(220_20%_4%/0.5)]">
        {/* Header bar */}
        <div className="px-5 py-3 border-b border-border/60 flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg gold-gradient flex items-center justify-center">
            <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-foreground tracking-wide">AUREUM AGENT</p>
            <p className="text-[10px] text-muted-foreground">Prospección inteligente</p>
          </div>
          {searchComplete && onReset && (
            <button onClick={onReset} className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-gold transition-colors">
              <RotateCcw className="h-3 w-3" /> Nueva búsqueda
            </button>
          )}
        </div>

        {/* Messages */}
        <div className="h-[300px] overflow-y-auto px-5 py-4 space-y-3 scrollbar-thin">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-2.5 animate-fade-in ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "agent" && (
                <div className="h-6 w-6 rounded-md bg-secondary flex-shrink-0 flex items-center justify-center mt-0.5">
                  <Sparkles className="h-3 w-3 text-gold" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary/10 text-foreground border border-primary/15"
                  : "bg-secondary/50 text-secondary-foreground border border-border/40"
              }`}>
                {msg.content.split("**").map((part, j) =>
                  j % 2 === 1
                    ? <strong key={j} className="text-gold font-semibold">{part}</strong>
                    : <span key={j}>{part}</span>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2.5 animate-fade-in">
              <div className="h-6 w-6 rounded-md bg-secondary flex-shrink-0 flex items-center justify-center mt-0.5">
                <Sparkles className="h-3 w-3 text-gold" />
              </div>
              <div className="bg-secondary/50 border border-border/40 rounded-xl px-4 py-3">
                <div className="flex gap-1">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Options + Input */}
        {!searchComplete && currentQuestion && !isTyping && (
          <div className="px-5 pb-4 border-t border-border/40 pt-3">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleOptionClick(opt)}
                  className="rounded-lg bg-secondary/70 border border-border/60 px-3 py-1.5 text-[11px] text-secondary-foreground hover:text-foreground hover:border-gold-dim/40 transition-all"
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
                className="flex-1 rounded-lg bg-background border border-border px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring/30"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="rounded-lg gold-gradient px-3 py-2 text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-30"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentChat;
