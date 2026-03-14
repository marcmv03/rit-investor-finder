import { useState, useCallback } from "react";
import { getSavedLeads, removeSavedLead, saveSearch, type Lead } from "@/data/leads";
import LeadDetail from "@/components/LeadDetail";
import AgentChat from "@/components/AgentChat";
import ProcessAnimation from "@/components/ProcessAnimation";
import PastSearches from "@/components/PastSearches";
import DashboardView from "@/components/DashboardView";
import ProspectTable from "@/components/ProspectTable";
import AppSidebar from "@/components/AppSidebar";
import { toast } from "sonner";

const Index = () => {
  const [agentResults, setAgentResults] = useState<Lead[] | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [crmLeads, setCrmLeads] = useState<Lead[]>(getSavedLeads());
  const [activeTab, setActiveTab] = useState("search");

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
    <div className="min-h-screen bg-background flex">
      <AppSidebar activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Main content – offset by sidebar width */}
      <main className="flex-1 ml-14">
        <div className="mx-auto max-w-7xl px-8 py-10">

          {/* ── SEARCH TAB ── */}
          {activeTab === "search" && (
            <div>
              {!agentResults && !showAnimation && (
                <div className="text-center mb-16 animate-fade-in pt-8">
                  <div className="flex items-center justify-center gap-3 mb-8">
                     <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-secondary/50 border border-border/80 shadow-lg">
                      <span className="font-display text-2xl font-bold gold-text">B</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-foreground tracking-wide flex items-center gap-3">
                      Aureum <span className="text-muted-foreground/40 font-light">|</span> <span className="gold-text text-lg tracking-widest">BE PREMIUM</span>
                    </h2>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5 font-medium">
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
                <AgentChat onResultsFound={handleAgentResults} onReset={handleAgentReset} />
              )}

              {showAnimation && pendingResults && (
                <ProcessAnimation totalLeads={pendingResults.length} onComplete={handleAnimationComplete} />
              )}

              {agentResults && agentResults.length > 0 && !showAnimation && (
                <div className="animate-fade-in">
                  <AgentChat onResultsFound={handleAgentResults} onReset={handleAgentReset} />
                  <div className="mt-10">
                    <ProspectTable leads={agentResults} onSaved={refreshCrm} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── HISTORY TAB ── */}
          {activeTab === "history" && (
            <PastSearches />
          )}

          {/* ── DASHBOARD TAB ── */}
          {activeTab === "dashboard" && (
            <DashboardView />
          )}
        </div>
      </main>

      {/* Lead Detail Panel */}
      {selectedLead && (
        <>
          <div className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40" onClick={() => setSelectedLead(null)} />
          <LeadDetail lead={selectedLead} onClose={() => setSelectedLead(null)} />
        </>
      )}
    </div>
  );
};

export default Index;
