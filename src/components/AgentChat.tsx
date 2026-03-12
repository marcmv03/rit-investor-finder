import { useState, useRef, useEffect } from "react";
import { Bot, User, Send, Loader2, Sparkles } from "lucide-react";
import { filterLeads, saveLead, type Lead } from "@/data/leads";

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
  interestZone?: string;
}

const QUESTIONS: { key: keyof AgentState; text: string; options: string[] }[] = [
  {
    key: "sector",
    text: "¿En qué sector te gustaría buscar inversores?",
    options: ["Family Office", "Financial Services", "Retail & Luxury", "Real Estate", "Technology", "Energy & Commodities", "Hospitality", "Pharma & Healthcare", "Todos"],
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
  const [messages, setMessages] = useState<Message[]>([
    { role: "agent", content: "👋 Soy tu agente de prospección AUREUM. Te haré algunas preguntas para encontrar los inversores HNWI más relevantes para ti." },
    { role: "agent", content: QUESTIONS[0].text },
  ]);
  const [state, setState] = useState<AgentState>({ step: 0 });
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [searchComplete, setSearchComplete] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addAgentMessage = (text: string) => {
    return new Promise<void>((resolve) => {
      setIsTyping(true);
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: "agent", content: text }]);
        setIsTyping(false);
        resolve();
      }, 600 + Math.random() * 400);
    });
  };

  const handleOptionClick = async (option: string) => {
    if (searchComplete) return;

    setMessages((prev) => [...prev, { role: "user", content: option }]);

    const currentQ = QUESTIONS[state.step];
    const newState = { ...state };

    // Parse answer
    if (currentQ.key === "sector") {
      newState.sector = option === "Todos" ? undefined : option;
    } else if (currentQ.key === "location") {
      newState.location = option === "Cualquiera" ? undefined : locationMap[option] || option.toLowerCase();
    } else if (currentQ.key === "tierLabel") {
      newState.tierLabel = option === "Cualquiera" ? undefined : option;
    } else if (currentQ.key === "minScore") {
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
      // Perform search
      await addAgentMessage("⏳ Perfecto. Analizando base de datos de inversores HNWI...");

      setTimeout(async () => {
        const results = filterLeads({
          sector: newState.sector,
          location: newState.location,
          tierLabel: newState.tierLabel as any,
          minScore: newState.minScore,
        });

        if (results.length > 0) {
          await addAgentMessage(
            `✅ He encontrado **${results.length} inversores** que coinciden con tus criterios. Los resultados incluyen scoring RIT, enriquecimiento y justificación IA.`
          );
          setSearchComplete(true);
          onResultsFound(results);
        } else {
          // Broaden search
          const broadResults = filterLeads({
            sector: newState.sector,
            minScore: newState.minScore ? newState.minScore - 10 : undefined,
          });
          if (broadResults.length > 0) {
            await addAgentMessage(
              `He ampliado los criterios y encontré **${broadResults.length} inversores** relevantes. Los resultados incluyen scoring RIT y enriquecimiento.`
            );
            setSearchComplete(true);
            onResultsFound(broadResults);
          } else {
            await addAgentMessage(
              "No encontré resultados con esos criterios. Mostrando toda la base de datos para que puedas explorar."
            );
            setSearchComplete(true);
            const { searchDatabase } = await import("@/data/leads");
            onResultsFound(searchDatabase);
          }
        }
      }, 1200);
    }
  };

  const handleSend = () => {
    if (!inputValue.trim() || searchComplete) return;
    handleOptionClick(inputValue.trim());
    setInputValue("");
  };

  const currentQuestion = state.step < QUESTIONS.length ? QUESTIONS[state.step] : null;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="glass-card rounded-xl border border-border overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3 border-b border-border bg-secondary/30 flex items-center gap-2">
          <div className="h-8 w-8 rounded-full gold-gradient flex items-center justify-center">
            <Bot className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Agente de Prospección</p>
            <p className="text-[10px] text-muted-foreground">Powered by AUREUM AI</p>
          </div>
          {searchComplete && onReset && (
            <button
              onClick={onReset}
              className="ml-auto text-xs text-gold hover:text-gold-glow transition-colors"
            >
              Nueva búsqueda
            </button>
          )}
        </div>

        {/* Messages */}
        <div className="h-[340px] overflow-y-auto px-5 py-4 space-y-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-2.5 animate-fade-in ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "agent" && (
                <div className="h-6 w-6 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center mt-0.5">
                  <Sparkles className="h-3 w-3 text-gold" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-gold/15 text-foreground border border-gold/20"
                    : "bg-secondary/60 text-secondary-foreground border border-border/50"
                }`}
              >
                {msg.content.split("**").map((part, j) =>
                  j % 2 === 1 ? (
                    <strong key={j} className="text-gold font-semibold">{part}</strong>
                  ) : (
                    <span key={j}>{part}</span>
                  )
                )}
              </div>
              {msg.role === "user" && (
                <div className="h-6 w-6 rounded-full bg-gold/20 flex-shrink-0 flex items-center justify-center mt-0.5">
                  <User className="h-3 w-3 text-gold" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2.5 animate-fade-in">
              <div className="h-6 w-6 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center mt-0.5">
                <Sparkles className="h-3 w-3 text-gold" />
              </div>
              <div className="bg-secondary/60 border border-border/50 rounded-lg px-4 py-3">
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Options / Input */}
        {!searchComplete && currentQuestion && !isTyping && (
          <div className="px-5 pb-4">
            <div className="flex flex-wrap gap-2 mb-3">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleOptionClick(opt)}
                  className="rounded-full bg-secondary/80 border border-border px-3.5 py-1.5 text-xs text-secondary-foreground hover:text-foreground hover:border-gold-dim/40 hover:bg-secondary transition-all"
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
                placeholder="O escribe tu respuesta..."
                className="flex-1 rounded-lg bg-card border border-border px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="rounded-lg gold-gradient px-3 py-2 text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentChat;
