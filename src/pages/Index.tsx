import { useState, useCallback } from "react";
import { Search, Crown, Sparkles, LayoutGrid, Table as TableIcon, Trash2 } from "lucide-react";
import { getSavedLeads, removeSavedLead, type Lead } from "@/data/leads";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import LeadCard from "@/components/LeadCard";
import LeadDetail from "@/components/LeadDetail";
import ScoreTable from "@/components/ScoreTable";
import AgentChat from "@/components/AgentChat";
import { toast } from "sonner";

const Index = () => {
  const [agentResults, setAgentResults] = useState<Lead[] | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [crmLeads, setCrmLeads] = useState<Lead[]>(getSavedLeads());
  const [crmView, setCrmView] = useState<"grid" | "table">("grid");
  const [activeTab, setActiveTab] = useState("search");

  const refreshCrm = () => setCrmLeads(getSavedLeads());

  const handleRemove = (id: string) => {
    removeSavedLead(id);
    refreshCrm();
    toast.success("Lead eliminado del pipeline");
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value === "crm") refreshCrm();
  };

  const handleAgentReset = () => {
    setAgentResults(null);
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
              Prospección IA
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

          {/* ── SEARCH / AGENT TAB ── */}
          <TabsContent value="search" className="mt-0">
            <div className="py-10 md:py-16">
              {!agentResults && (
                <div className="text-center mb-10 animate-fade-in">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold mb-3 font-medium">Prospección HNWI</p>
                  <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-3 leading-tight">
                    Encuentra inversores<br /><span className="gold-text">de alto patrimonio</span>
                  </h1>
                  <p className="text-muted-foreground text-sm max-w-lg mx-auto leading-relaxed">
                    Nuestro agente de IA te guiará para identificar los perfiles más relevantes con scoring y enriquecimiento automático.
                  </p>
                </div>
              )}

              <AgentChat
                onResultsFound={setAgentResults}
                onReset={handleAgentReset}
              />

              {/* Results Table */}
              {agentResults && agentResults.length > 0 && (
                <div className="mt-8 animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="font-display text-xl font-bold text-foreground">
                        Resultados <span className="gold-text">({agentResults.length})</span>
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Perfiles enriquecidos con scoring RIT y justificación IA
                      </p>
                    </div>
                  </div>
                  <ScoreTable leads={agentResults} onSaved={refreshCrm} />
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
                    Usa el agente de prospección para encontrar inversores y guárdalos aquí.
                  </p>
                  <button
                    onClick={() => setActiveTab("search")}
                    className="mt-6 gold-gradient rounded-lg px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    Ir a Prospección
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
                <ScoreTable leads={crmLeads} onSaved={refreshCrm} />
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
