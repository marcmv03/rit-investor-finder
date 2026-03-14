import { useState, useCallback } from "react";
import { getSavedLeads, type Lead } from "@/data/leads";
import LeadDetail from "@/components/LeadDetail";
import AgentChat from "@/components/AgentChat";
import RecentLeads from "@/components/RecentLeads";
import PastSearches from "@/components/PastSearches";
import DashboardView from "@/components/DashboardView";
import AppSidebar from "@/components/AppSidebar";

const Index = () => {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [crmLeads, setCrmLeads] = useState<Lead[]>(getSavedLeads());
  const [activeTab, setActiveTab] = useState("search");
  const [historyKey, setHistoryKey] = useState(0);

  const refreshCrm = () => setCrmLeads(getSavedLeads());

  const handleTabChange = useCallback((value: string) => {
    setActiveTab(value);
    if (value === "crm") refreshCrm();
    if (value === "history") setHistoryKey((k) => k + 1);
  }, []);

  return (
    <div className="min-h-screen bg-background flex">
      <AppSidebar activeTab={activeTab} onTabChange={handleTabChange} />

      <main className="flex-1 ml-14">
        <div className="mx-auto max-w-7xl px-8 py-10">

          {activeTab === "search" && (
            <div>
              <div className="text-center mb-16 animate-fade-in pt-8">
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

              <AgentChat />
              <RecentLeads />
            </div>
          )}

          {activeTab === "history" && <PastSearches key={historyKey} />}
          {activeTab === "dashboard" && <DashboardView />}
        </div>
      </main>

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
