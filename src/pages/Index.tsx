import { useState, useCallback } from "react";
import { Search, Crown, Sparkles, LayoutGrid, Table as TableIcon, Trash2 } from "lucide-react";
import { searchLeads, getSavedLeads, removeSavedLead, type Lead } from "@/data/leads";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import SearchResultCard from "@/components/SearchResultCard";
import LeadCard from "@/components/LeadCard";
import LeadDetail from "@/components/LeadDetail";
import ScoreTable from "@/components/ScoreTable";
import { toast } from "sonner";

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
  const [crmLeads, setCrmLeads] = useState<Lead[]>(getSavedLeads());
  const [crmView, setCrmView] = useState<"grid" | "table">("grid");
  const [activeTab, setActiveTab] = useState("search");

  const refreshCrm = () => setCrmLeads(getSavedLeads());

  const handleSearch = useCallback(
    (searchQuery?: string) => {
      const q = searchQuery ?? query;
      if (!q.trim()) return;
      setIsSearching(true);
      setHasSearched(true);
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

  const handleRemove = (id: string) => {
    removeSavedLead(id);
    refreshCrm();
    toast.success("Lead eliminado del pipeline");
  };

  // Refresh CRM leads when switching to CRM tab
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value === "crm") refreshCrm();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Crown className="h-5 w-5 text-gold" />
            <span className="font-display text-base font-semibold gold-text tracking-wide">AUREUM</span>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="mx-auto w-full max-w-7xl px-6 pt-6">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="bg-secondary/60 border border-border">
            <TabsTrigger value="search" className="data-[state=active]:bg-card data-[state=active]:text-gold data-[state=active]:shadow-sm">
              <Search className="h-3.5 w-3.5 mr-1.5" />
              Búsqueda
            </TabsTrigger>
            <TabsTrigger value="crm" className="data-[state=active]:bg-card data-[state=active]:text-gold data-[state=active]:shadow-sm">
              <Crown className="h-3.5 w-3.5 mr-1.5" />
              CRM Pipeline
              {crmLeads.length > 0 && (
                <span className="ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold/20 text-[10px] font-semibold text-gold">
                  {crmLeads.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* ── SEARCH TAB ── */}
          <TabsContent value="search" className="mt-0">
            <div className="flex flex-col items-center">
              <div
                className={`w-full max-w-2xl mx-auto transition-all duration-700 ${
                  hasSearched ? "pt-6" : "pt-24 pb-8"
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
                    className="w-full rounded-xl bg-card border border-border py-4 pr-28 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold-dim/50 transition-all shadow-lg shadow-background/50"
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
                <div className="w-full max-w-3xl mx-auto mt-4 pb-12">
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
                            onSaved={refreshCrm}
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
          </TabsContent>

          {/* ── CRM TAB ── */}
          <TabsContent value="crm" className="mt-0">
            <div className="py-6">
              <div className="mb-6 flex items-end justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    Pipeline <span className="gold-text">CRM</span>
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Tus leads enriquecidos · scoring RIT y justificación
                  </p>
                </div>
                {crmLeads.length > 0 && (
                  <div className="flex items-center gap-1 rounded-lg bg-secondary p-1">
                    <button
                      onClick={() => setCrmView("grid")}
                      className={`rounded-md p-2 transition-colors ${crmView === "grid" ? "bg-card text-gold" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setCrmView("table")}
                      className={`rounded-md p-2 transition-colors ${crmView === "table" ? "bg-card text-gold" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      <TableIcon className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {crmLeads.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                    <Crown className="h-7 w-7 text-gold-dim" />
                  </div>
                  <p className="text-foreground font-display text-lg mb-2">Sin leads en el pipeline</p>
                  <p className="text-muted-foreground text-sm max-w-sm">
                    Busca inversores HNWI en la pestaña de Búsqueda, enriquece sus perfiles y guárdalos aquí.
                  </p>
                  <button
                    onClick={() => setActiveTab("search")}
                    className="mt-6 gold-gradient rounded-lg px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    Ir a Búsqueda
                  </button>
                </div>
              ) : crmView === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {crmLeads.map((lead, i) => (
                    <div key={lead.id} className="relative group">
                      <LeadCard lead={lead} onClick={setSelectedLead} index={i} />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemove(lead.id);
                        }}
                        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 rounded-full p-1.5 bg-destructive/80 text-destructive-foreground hover:bg-destructive transition-all"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <ScoreTable leads={crmLeads} />
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Lead Detail Panel */}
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
