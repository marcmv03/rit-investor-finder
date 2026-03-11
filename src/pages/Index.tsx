import { useState, useCallback } from "react";
import { Search, Crown, Sparkles, ArrowRight } from "lucide-react";
import { searchLeads, type Lead } from "@/data/leads";
import SearchResultCard from "@/components/SearchResultCard";
import LeadDetail from "@/components/LeadDetail";
import { useNavigate } from "react-router-dom";

const suggestions = [
  "CEOs en México buscando en Madrid",
  "Inversores en Miami interesados en Marbella",
  "Family offices en Europa",
  "UHNWI en Dubai",
  "Chairwoman real estate",
];

const Index = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Lead[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const navigate = useNavigate();

  const handleSearch = useCallback(
    (searchQuery?: string) => {
      const q = searchQuery ?? query;
      if (!q.trim()) return;
      setIsSearching(true);
      setHasSearched(true);
      // Simulate network delay
      setTimeout(() => {
        setResults(searchLeads(q));
        setIsSearching(false);
      }, 800);
    },
    [query]
  );

  const handleSuggestion = (s: string) => {
    setQuery(s);
    handleSearch(s);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Minimal top bar */}
      <header className="w-full px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Crown className="h-5 w-5 text-gold" />
          <span className="font-display text-base font-semibold gold-text tracking-wide">AUREUM</span>
        </div>
        <button
          onClick={() => navigate("/dashboard")}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
        >
          Mis Leads Guardados
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </header>

      {/* Hero search area */}
      <div
        className={`flex-1 flex flex-col items-center transition-all duration-700 ${
          hasSearched ? "pt-8" : "justify-center"
        }`}
      >
        <div
          className={`w-full max-w-2xl px-6 transition-all duration-700 ${
            hasSearched ? "" : "mb-8"
          }`}
        >
          {!hasSearched && (
            <div className="text-center mb-10 animate-fade-in">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
                Encuentra <span className="gold-text">HNWI</span>
              </h1>
              <p className="text-muted-foreground text-base max-w-md mx-auto">
                Busca inversores de alto patrimonio, enriquece sus perfiles y guárdalos en tu pipeline.
              </p>
            </div>
          )}

          {/* Search box */}
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-gold transition-colors" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Busca por nombre, empresa, zona, cargo o patrimonio..."
              className="w-full rounded-xl bg-card border border-border py-4 pl-13 pr-28 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold-dim/50 transition-all shadow-lg shadow-background/50"
              style={{ paddingLeft: "3.25rem" }}
            />
            <button
              onClick={() => handleSearch()}
              disabled={!query.trim() || isSearching}
              className="absolute right-2 top-1/2 -translate-y-1/2 gold-gradient rounded-lg px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-40"
            >
              {isSearching ? (
                <span className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Buscando
                </span>
              ) : (
                "Buscar"
              )}
            </button>
          </div>

          {/* Suggestions */}
          {!hasSearched && (
            <div className="flex flex-wrap justify-center gap-2 mt-5 animate-fade-in" style={{ animationDelay: "200ms" }}>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSuggestion(s)}
                  className="rounded-full bg-secondary/60 border border-border px-3.5 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:border-gold-dim/40 hover:bg-secondary transition-all"
                >
                  <Sparkles className="inline h-3 w-3 mr-1 text-gold-dim" />
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results */}
        {hasSearched && (
          <div className="w-full max-w-3xl px-6 mt-6 pb-12">
            {isSearching ? (
              <div className="flex flex-col items-center gap-3 py-16">
                <div className="h-8 w-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
                <p className="text-sm text-muted-foreground">Buscando inversores...</p>
              </div>
            ) : results.length > 0 ? (
              <>
                <p className="text-sm text-muted-foreground mb-4">
                  {results.length} resultado{results.length !== 1 ? "s" : ""} encontrado{results.length !== 1 ? "s" : ""}
                </p>
                <div className="space-y-3">
                  {results.map((lead, i) => (
                    <SearchResultCard
                      key={lead.id}
                      lead={lead}
                      index={i}
                      onViewDetail={setSelectedLead}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground">No se encontraron inversores para "<span className="text-foreground">{query}</span>"</p>
                <p className="text-xs text-muted-foreground mt-2">Intenta con: CEO, Miami, Madrid, Dubai, Monterrey...</p>
              </div>
            )}
          </div>
        )}
      </div>

      {selectedLead && (
        <>
          <div
            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40"
            onClick={() => setSelectedLead(null)}
          />
          <LeadDetail lead={selectedLead} onClose={() => setSelectedLead(null)} />
        </>
      )}
    </div>
  );
};

export default Index;
