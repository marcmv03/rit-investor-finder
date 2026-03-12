import { useState, useCallback, useRef } from "react";
import { getSavedLeads, removeSavedLead, saveSearch, type Lead } from "@/data/leads";
import AgentChat from "@/components/AgentChat";
import ProcessAnimation from "@/components/ProcessAnimation";
import PastSearches from "@/components/PastSearches";
import DashboardView from "@/components/DashboardView";
import ProspectTable from "@/components/ProspectTable";
import { toast } from "sonner";

const Index = () => {
  const [agentResults, setAgentResults] = useState<Lead[] | null>(null);
  const [showAnimation, setShowAnimation] = useState(false);
  const [pendingResults, setPendingResults] = useState<Lead[] | null>(null);
  const [searchFilters, setSearchFilters] = useState<Record<string, any>>({});

  const pastSearchesRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const prospectionRef = useRef<HTMLDivElement>(null);

  const refreshCrm = () => {};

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

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ── Header ── */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="mx-auto max-w-6xl px-8 py-5 flex items-center justify-between">
          <span className="font-display text-lg font-bold tracking-[0.2em] text-foreground">
            AUREUM
          </span>
          <nav className="flex items-center gap-8">
            <button onClick={() => scrollTo(prospectionRef)} className="font-sans text-xs font-light uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
              Prospección
            </button>
            <button onClick={() => scrollTo(pastSearchesRef)} className="font-sans text-xs font-light uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
              Búsquedas
            </button>
            <button onClick={() => scrollTo(dashboardRef)} className="font-sans text-xs font-light uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
              Dashboard
            </button>
          </nav>
        </div>
      </header>

      {/* ── SECTION 1: PROSPECCIÓN ── */}
      <section ref={prospectionRef} className="mx-auto max-w-6xl px-8">
        <div className="py-20 md:py-28">
          {!agentResults && !showAnimation && (
            <div className="text-center mb-16 animate-fade-in">
              <p className="font-sans text-[10px] font-light uppercase tracking-[0.4em] text-muted-foreground mb-6">
                Detección inteligente de inversores
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-normal text-foreground mb-4 leading-[1.15]">
                Encuentra perfiles<br />
                de alto patrimonio
              </h1>
              <p className="font-sans text-sm font-light text-muted-foreground max-w-md mx-auto leading-relaxed">
                Introduce tu petición en lenguaje natural para localizar inversores HNWI
                con señales de patrimonio verificadas.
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
              <div className="mt-12">
                <ProspectTable leads={agentResults} onSaved={refreshCrm} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Golden Divider ── */}
      <div className="mx-auto max-w-6xl px-8">
        <div className="border-t divider-gold" />
      </div>

      {/* ── SECTION 2: BÚSQUEDAS PASADAS ── */}
      <section ref={pastSearchesRef} className="mx-auto max-w-6xl px-8">
        <div className="py-16">
          <PastSearches />
        </div>
      </section>

      {/* ── Golden Divider ── */}
      <div className="mx-auto max-w-6xl px-8">
        <div className="border-t divider-gold" />
      </div>

      {/* ── SECTION 3: DASHBOARD ── */}
      <section ref={dashboardRef} className="mx-auto max-w-6xl px-8">
        <div className="py-16 pb-24">
          <DashboardView />
        </div>
      </section>
    </div>
  );
};

export default Index;
