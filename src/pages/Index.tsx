import { useState } from "react";
import { leads, type Lead } from "@/data/leads";
import SearchHeader from "@/components/SearchHeader";
import LeadCard from "@/components/LeadCard";
import LeadDetail from "@/components/LeadDetail";
import ScoreTable from "@/components/ScoreTable";
import { LayoutGrid, Table } from "lucide-react";

const Index = () => {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [view, setView] = useState<"grid" | "table">("grid");

  return (
    <div className="min-h-screen bg-background">
      <SearchHeader />

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Leads de <span className="gold-text">Alta Prioridad</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Prospectos cualificados con mayor probabilidad de conversión
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-secondary p-1">
            <button
              onClick={() => setView("grid")}
              className={`rounded-md p-2 transition-colors ${view === "grid" ? "bg-card text-gold" : "text-muted-foreground hover:text-foreground"}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView("table")}
              className={`rounded-md p-2 transition-colors ${view === "table" ? "bg-card text-gold" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Table className="h-4 w-4" />
            </button>
          </div>
        </div>

        {view === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {leads.map((lead, i) => (
              <LeadCard key={lead.id} lead={lead} onClick={setSelectedLead} index={i} />
            ))}
          </div>
        ) : (
          <ScoreTable />
        )}
      </main>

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
