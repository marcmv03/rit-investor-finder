import { useState, useRef, useEffect } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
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
          await addAgentMessage(`${results.length} inversores encontrados.`);
          setSearchComplete(true);
          onResultsFound(results, { sector: newState.sector, location: newState.location, tierLabel: newState.tierLabel, minScore: newState.minScore });
        } else {
          const broad = filterLeads({ sector: newState.sector, minScore: newState.minScore ? newState.minScore - 10 : undefined });
          if (broad.length > 0) {
            await addAgentMessage(`Criterios ampliados: ${broad.length} inversores relevantes.`);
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

  // ── Hero search box ──
  if (!started) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="flex items-center border border-border overflow-hidden">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Introduce tu petición (ej: CEOs en Barcelona con +10M facturación)"
            className="flex-1 bg-transparent px-6 py-5 text-sm font-sans font-light text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <button
          onClick={handleSend}
          className="w-full mt-4 bg-primary text-primary-foreground px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.2em] hover:opacity-90 transition-opacity"
        >
          Iniciar Búsqueda Agéntica
        </button>

        <div className="flex flex-wrap gap-3 mt-6 justify-center">
          {[
            "Family Offices en Europa",
            "UHNW inversores Real Estate",
            "CEOs tecnología Asia",
          ].map((s) => (
            <button
              key={s}
              onClick={() => startAgent(s)}
              className="font-sans text-[11px] font-light text-muted-foreground border border-border px-4 py-2 hover:border-primary hover:text-foreground transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ── Conversation ──
  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="space-y-3 mb-6 max-h-[360px] overflow-y-auto">
        {messages.map((msg, i) => (
          <div key={i} className={`flex animate-fade-in ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] px-5 py-3 ${
              msg.role === "user"
                ? "bg-secondary text-foreground"
                : "border border-border text-foreground"
            }`}>
              <p className="text-[13px] font-sans font-light leading-relaxed">
                {msg.content}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="border border-border px-5 py-3">
              <div className="flex gap-1.5 items-center h-5">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-1 w-1 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {!searchComplete && currentQuestion && !isTyping && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {currentQuestion.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleOptionClick(opt)}
                className="border border-border px-4 py-2 text-xs font-sans font-light text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="flex gap-0">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Escribe tu respuesta…"
              className="flex-1 border border-border px-4 py-3 text-sm font-sans font-light text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="bg-primary text-primary-foreground px-4 py-3 hover:opacity-90 transition-opacity disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1} />
            </button>
          </div>
        </div>
      )}

      {searchComplete && onReset && (
        <button onClick={onReset} className="flex items-center gap-1.5 text-xs font-sans font-light text-muted-foreground hover:text-primary transition-colors mt-3">
          <RotateCcw className="h-3 w-3" strokeWidth={1} /> Nueva búsqueda
        </button>
      )}
    </div>
  );
};

export default AgentChat;
