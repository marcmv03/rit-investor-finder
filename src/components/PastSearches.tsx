import { useState, useEffect } from "react";
import { Clock, Search, ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { getSavedSearches, deleteSavedSearch, type SavedSearch } from "@/data/leads";
import ProspectTable from "./ProspectTable";

const PastSearches = () => {
  const [searches, setSearches] = useState<SavedSearch[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setSearches(getSavedSearches());
  }, []);

  const handleDelete = (id: string) => {
    deleteSavedSearch(id);
    setSearches(getSavedSearches());
  };

  if (searches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
        <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
          <Clock className="h-7 w-7 text-gold-dim" />
        </div>
        <p className="text-foreground font-display text-lg mb-2">Sin búsquedas anteriores</p>
        <p className="text-muted-foreground text-sm max-w-sm">
          Realiza una búsqueda en la sección de Prospección IA y aparecerá aquí automáticamente.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Búsquedas <span className="gold-text">Pasadas</span>
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Historial de {searches.length} búsqueda{searches.length !== 1 ? "s" : ""} realizadas
        </p>
      </div>

      {searches.map((search) => {
        const isExpanded = expandedId === search.id;

        return (
          <div
            key={search.id}
            className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300"
          >
            {/* Search header */}
            <button
              onClick={() => setExpandedId(isExpanded ? null : search.id)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-secondary/10 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-[hsl(var(--gold)/0.08)] border border-[hsl(var(--gold)/0.15)] flex items-center justify-center">
                  <Search className="h-4 w-4 text-gold" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-foreground">
                    {search.filters.sector || "Todos los sectores"}
                    {(search.filters as any).tierLabel && ` · ${(search.filters as any).tierLabel}`}
                    {search.filters.targetBudget && ` · ${search.filters.targetBudget}`}
                    {search.filters.location && ` · ${search.filters.location}`}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {new Date(search.timestamp).toLocaleDateString("es-ES", {
                      day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
                    })}
                    {" · "}
                    <span className="text-gold/70">{search.leads.length} resultados</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(search.id); }}
                  className="rounded-lg p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            </button>

            {/* Expanded table */}
            {isExpanded && (
              <div className="border-t border-border/40 animate-fade-in p-5 bg-card/30">
                <ProspectTable leads={search.leads} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default PastSearches;
