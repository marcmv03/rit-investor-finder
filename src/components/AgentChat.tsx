import { useState, useRef, useEffect } from "react";
import { Search, ArrowRight, RotateCcw, Loader2, Save, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AgentChatProps {
  onResultsFound?: (output: string) => void;
  onReset?: () => void;
  onSaveResults?: () => void;
}

const AgentChat = ({ onResultsFound, onReset, onSaveResults }: AgentChatProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [hasResults, setHasResults] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [started, setStarted] = useState(false);
  const [sessionId] = useState(() => crypto.randomUUID());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    setIsTyping(true);
    try {
      const { data, error } = await supabase.functions.invoke("agent-chat", {
        body: { message: text, sessionId },
      });

      if (error) throw error;

      const output = data?.output || "Sin respuesta del agente.";
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: output },
      ]);

      // Detect if the response contains table/results (markdown table or multiple profiles)
      const looksLikeResults = output.includes("|") && output.includes("---") || output.includes("perfil") && output.length > 500;
      if (looksLikeResults && isSearching) {
        setHasResults(true);
      }

      onResultsFound?.(output);
    } catch (err) {
      console.error("Agent error:", err);
      toast.error("Error al conectar con el agente. Intenta de nuevo.");
    } finally {
      setIsTyping(false);
      setIsSearching(false);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;
    const text = inputValue.trim();
    setInputValue("");

    if (!started) setStarted(true);

    // If we already have at least 2 messages (1 round of Q&A), this is likely the search confirmation
    if (messages.length >= 2) {
      setIsSearching(true);
    }

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    await sendMessage(text);
  };

  const handleReset = () => {
    setMessages([]);
    setStarted(false);
    setIsSearching(false);
    setHasResults(false);
    setInputValue("");
    onReset?.();
  };

  const handleSaveResults = () => {
    toast.success("Resultados guardados en tu pipeline");
    onSaveResults?.();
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
                  setMessages([{ role: "user", content: s }]);
                  sendMessage(s);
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
              <div className="text-[13px] leading-relaxed text-foreground prose prose-sm prose-invert max-w-none prose-headings:text-gold prose-headings:font-display prose-strong:text-gold prose-strong:font-semibold prose-a:text-gold prose-a:underline prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0.5 prose-table:text-xs prose-th:text-gold prose-th:border-border prose-td:border-border">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {msg.content}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator: rich search animation or simple dots */}
        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            {isSearching ? (
              <div className="w-full max-w-sm rounded-2xl rounded-bl-md border border-[hsl(var(--gold)/0.3)] bg-card/80 shadow-[0_0_30px_hsl(var(--gold)/0.05)] px-5 py-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-9 w-9 rounded-lg bg-[hsl(var(--gold)/0.15)] border border-[hsl(var(--gold)/0.3)] flex items-center justify-center">
                    <Loader2 className="h-4 w-4 text-gold animate-spin" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">Buscando inversores</p>
                    <p className="text-[11px] text-muted-foreground">Escaneando base de datos…</p>
                  </div>
                </div>
                <div className="h-1 w-full rounded-full bg-secondary/60 overflow-hidden">
                  <div className="h-full w-1/3 rounded-full gold-gradient animate-[search-bar_1.5s_ease-in-out_infinite]" />
                </div>
              </div>
            ) : (
              <div className="rounded-2xl rounded-bl-md bg-secondary/40 border border-border/40 px-5 py-3">
                <div className="flex gap-1.5 items-center h-5">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input always visible */}
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Escribe tu mensaje…"
          className="flex-1 rounded-xl bg-card border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[hsl(var(--gold-dim))] transition-colors"
        />
        <button
          onClick={handleSend}
          disabled={!inputValue.trim() || isTyping}
          className="rounded-xl gold-gradient px-4 py-3 text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-30"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Action buttons after results */}
      {hasResults && !isTyping && (
        <div className="flex items-center gap-3 mt-4 animate-fade-in">
          <button
            onClick={handleSaveResults}
            className="inline-flex items-center gap-2 rounded-xl gold-gradient px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Save className="h-4 w-4" />
            Guardar resultados
          </button>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground hover:border-[hsl(var(--gold-dim)/0.4)] transition-all"
          >
            <RefreshCw className="h-4 w-4" />
            Nueva búsqueda
          </button>
        </div>
      )}

      {!hasResults && (
        <button onClick={handleReset} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold transition-colors mt-3">
          <RotateCcw className="h-3 w-3" /> Nueva búsqueda
        </button>
      )}
    </div>
  );
};

export default AgentChat;
