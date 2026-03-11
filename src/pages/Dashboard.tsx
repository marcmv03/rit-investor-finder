import { useState, useEffect } from "react";
import { Crown, ArrowLeft, LayoutGrid, Table, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getSavedLeads, removeSavedLead, type Lead } from "@/data/leads";
import LeadCard from "@/components/LeadCard";
import LeadDetail from "@/components/LeadDetail";
import ScoreTable from "@/components/ScoreTable";
import { toast } from "sonner";

const Dashboard = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [view, setView] = useState<"grid" | "table">("grid");
  const navigate = useNavigate();

  useEffect(() => {
    setLeads(getSavedLeads());
  }, []);

  const handleRemove = (id: string) => {
    removeSavedLead(id);
    setLeads(getSavedLeads());
    toast.success("Lead eliminado del pipeline");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2.5">
              <Crown className="h-5 w-5 text-gold" />
              <span className="font-display text-base font-semibold gold-text tracking-wide">AUREUM</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-block h-2 w-2 rounded-full gold-gradient" />
            {leads.length} lead{leads.length !== 1 ? "s" : ""} guardado{leads.length !== 1 ? "s" : ""}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Leads <span className="gold-text">Guardados</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Tu pipeline de inversores enriquecidos
            </p>
          </div>
          {leads.length > 0 && (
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
          )}
        </div>

        {leads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Crown className="h-7 w-7 text-gold-dim" />
            </div>
            <p className="text-foreground font-display text-lg mb-2">Sin leads guardados</p>
            <p className="text-muted-foreground text-sm max-w-sm">
              Busca inversores HNWI, enriquece sus perfiles y guárdalos aquí para construir tu pipeline.
            </p>
            <button
              onClick={() => navigate("/")}
              className="mt-6 gold-gradient rounded-lg px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Buscar inversores
            </button>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {leads.map((lead, i) => (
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
          <ScoreTable leads={leads} />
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

export default Dashboard;
