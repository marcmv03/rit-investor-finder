import { useState, useRef, useEffect } from "react";
import { Search, ArrowRight, RotateCcw } from "lucide-react";
import { filterLeads, searchDatabase, type Lead } from "@/data/leads";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AgentChatProps {
  onResultsFound: (leads: Lead[], filters?: Record<string, any>) => void;
  onReset?: () => void;
}

const AgentChat = ({ onResultsFound, onReset }: AgentChatProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [searchComplete, setSearchComplete] = useState(false);
  const [started, setStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const callAgent = async (conversationMessages: Message[]) => {
    setIsTyping(true);
    try {
      const { data, error } = await supabase.functions.invoke("agent-chat", {
        body: { messages: conversationMessages },
      });

      if (error) throw error;

      const choice = data?.choices?.[0];
      if (!choice) throw new Error("No response from AI");

      const msg = choice.message;

      // Check if AI called execute_search
      if (msg.tool_calls && msg.tool_calls.length > 0) {
        const toolCall = msg.tool_calls[0];
        if (toolCall.function?.name === "execute_search") {
          const filters = JSON.parse(toolCall.function.arguments || "{}");
          
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: "Buscando perfiles en la base de datos…" },
          ]);
          setIsTyping(false);

          setTimeout(() => {
            const results = filterLeads({
              sector: filters.sector || undefined,
              location: filters.location || undefined,
              targetBudget: filters.targetBudget || undefined,
              culturalCluster: filters.culturalCluster || undefined,
              minScore: filters.minScore || undefined,
              capitalVehicle: filters.capitalVehicle || undefined,
              signalStrength: filters.signalStrength || undefined,
            });

            if (results.length > 0) {
              setMessages((prev) => [
                ...prev,
                { role: "assistant", content: `**${results.length} inversores** encontrados que coinciden con tu búsqueda.` },
              ]);
              setSearchComplete(true);
              onResultsFound(results, filters);
            } else {
              // Broaden search
              const broad = filterLeads({
                sector: filters.sector || undefined,
                minScore: filters.minScore ? Math.max(40, filters.minScore - 20) : undefined,
              });
              if (broad.length > 0) {
                setMessages((prev) => [
                  ...prev,
                  { role: "assistant", content: `Criterios ampliados: **${broad.length} inversores** relevantes encontrados.` },
                ]);
                setSearchComplete(true);
                onResultsFound(broad, filters);
              } else {
                setMessages((prev) => [
                  ...prev,
                  { role: "assistant", content: `Mostrando toda la base de datos: **${searchDatabase.length} inversores**.` },
                ]);
                setSearchComplete(true);
                onResultsFound(searchDatabase, {});
              }
            }
          }, 800);
          return;
        }
      }

      // Regular text response
      if (msg.content) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: msg.content },
        ]);
      }
    } catch (err) {
      console.error("Agent error:", err);
      toast.error("Error al conectar con el agente. Intenta de nuevo.");
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;
    const text = inputValue.trim();
    setInputValue("");

    if (!started) {
      setStarted(true);
      const newMessages: Message[] = [{ role: "user", content: text }];
      setMessages(newMessages);
      await callAgent(newMessages);
      return;
    }

    if (searchComplete) return;

    const newMessages = [...messages, { role: "user" as const, content: text }];
    setMessages(newMessages);
    await callAgent(newMessages);
  };

  // ── Hero search box ──
  if (!started) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4">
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
            "Family Offices europeos con €15M+",
            "Capital latinoamericano para Madrid",
            "Tech founders post-exit score alto",
            "Inversores activos en Barcelona",
          ].map((s) => (
            <button
              key={s}
              onClick={() => {
                setInputValue(s);
                setTimeout(() => {
                  setStarted(true);
                  const newMessages: Message[] = [{ role: "user", content: s }];
                  setMessages(newMessages);
                  callAgent(newMessages);
                }, 0);
              }}
              className="text-[11px] text-muted-foreground border border-border/50 rounded-full px-4 py-1.5 hover:border-[hsl(var(--gold-dim)/0.4)] hover:text-foreground transition-all duration-200"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ── Conversation flow ──
  return (
    <div className="w-full max-w-3xl mx-auto px-4 animate-fade-in">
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

      {!searchComplete && !isTyping && (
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
      )}

      {searchComplete && onReset && (
        <button onClick={onReset} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold transition-colors mt-2">
          <RotateCcw className="h-3 w-3" /> Nueva búsqueda
        </button>
      )}
    </div>
  );
};

export default AgentChat;
