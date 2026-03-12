import { useState, useCallback } from "react";
import { Search, Crown, LayoutGrid, Table as TableIcon, Trash2, History, BarChart3 } from "lucide-react";
import { getSavedLeads, removeSavedLead, saveSearch, type Lead } from "@/data/leads";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import LeadCard from "@/components/LeadCard";
import LeadDetail from "@/components/LeadDetail";
import ScoreTable from "@/components/ScoreTable";
import ProspectTable from "@/components/ProspectTable";
import AgentChat from "@/components/AgentChat";
import ProcessAnimation from "@/components/ProcessAnimation";
import PastSearches from "@/components/PastSearches";
import DashboardView from "@/components/DashboardView";
import { toast } from "sonner";

const Index = () => {
  const [agentResults, setAgentResults] = useState<Lead[] | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [crmLeads, setCrmLeads] = useState<Lead[]>(getSavedLeads());
  const [activeTab, setActiveTab] = useState("search");

  // Process animation state
  const [showAnimation, setShowAnimation] = useState(false);
  const [pendingResults, setPendingResults] = useState<Lead[] | null>(null);
  const [searchFilters, setSearchFilters] = useState<Record<string, any>>({});

  const refreshCrm = () => setCrmLeads(getSavedLeads());

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value === "crm") refreshCrm();
  };

  const handleAgentResults = useCallback((leads: Lead[], filters?: Record<string, any>) => {
    setPendingResults(leads);
    setSearchFilters(filters || {});
    setShowAnimation(true);
  }, []);

  const handleAnimationComplete = useCallback(() => {
    setShowAnimation(false);
    if (pendingResults) {
      setAgentResults(pendingResults);
      // Save search to history
      saveSearch(searchFilters, pendingResults);
      setPendingResults(null);
    }
  }, [pendingResults, searchFilters]);

  const handleAgentReset = () => {
    setAgentResults(null);
    setShowAnimation(false);
    setPendingResults(null);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Crown className="h-5 w-5 text-gold" />
            <span className="font-display text-base font-semibold gold-text tracking-[0.15em]">AUREUM</span>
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
            <TabsTrigger value="history" className="data-[state=active]:bg-card data-[state=active]:text-gold data-[state=active]:shadow-sm">
              <History className="h-3.5 w-3.5 mr-1.5" />
              Búsquedas Pasadas
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-card data-[state=active]:text-gold data-[state=active]:shadow-sm">
              <BarChart3 className="h-3.5 w-3.5 mr-1.5" />
              Dashboard
            </TabsTrigger>
          </TabsList>

          {/* ── SEARCH / AGENT TAB ── */}
          <TabsContent value="search" className="mt-0">
            <div className="py-12 md:py-20">
              {!agentResults && !showAnimation && (
                <div className="text-center mb-14 animate-fade-in">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-gold/60 mb-5 font-medium">
                    Detección inteligente de inversores
                  </p>
                  <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-5 leading-[1.1]">
                    Encuentra perfiles<br />
                    <span className="gold-text">de alto patrimonio</span>
                  </h1>
                  <p className="text-muted-foreground text-sm max-w-lg mx-auto leading-relaxed">
                    Nuestro agente te guiará para localizar inversores HNWI,
                    enriquecer sus perfiles y guardarlos en tu pipeline.
                  </p>
                </div>
              )}

              {!showAnimation && !agentResults && (
                <AgentChat
                  onResultsFound={handleAgentResults}
                  onReset={handleAgentReset}
                />
              )}

              {/* Process Animation */}
              {showAnimation && pendingResults && (
                <ProcessAnimation
                  totalLeads={pendingResults.length}
                  onComplete={handleAnimationComplete}
                />
              )}

              {/* Results */}
              {agentResults && agentResults.length > 0 && !showAnimation && (
                <div className="animate-fade-in">
                  <AgentChat
                    onResultsFound={handleAgentResults}
                    onReset={handleAgentReset}
                  />
                  <div className="mt-10">
                    <ProspectTable leads={agentResults} onSaved={refreshCrm} />
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* ── HISTORY TAB ── */}
          <TabsContent value="history" className="mt-0">
            <div className="py-6">
              <PastSearches />
            </div>
          </TabsContent>

          {/* ── DASHBOARD TAB ── */}
          <TabsContent value="dashboard" className="mt-0">
            <DashboardView />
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
