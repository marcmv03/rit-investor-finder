import { useState, useEffect } from "react";
import { Clock, ChevronDown, ChevronUp, Eye, Trash2 } from "lucide-react";
import type { Lead } from "@/data/leads";
import { getSavedSearches, deleteSavedSearch, type SavedSearch } from "@/data/leads";
import LeadDetail from "./LeadDetail";

const PastSearches = () => {
  const [searches, setSearches] = useState<SavedSearch[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    setSearches(getSavedSearches());
  }, []);

  const handleDelete = (id: string) => {
    deleteSavedSearch(id);
    setSearches(getSavedSearches());
  };

  if (searches.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <p className="font-display text-lg text-foreground mb-2">Sin búsquedas anteriores</p>
        <p className="font-sans text-sm font-light text-muted-foreground max-w-sm mx-auto">
          Realiza una búsqueda en la sección de Prospección y aparecerá aquí automáticamente.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-0 animate-fade-in">
      <div className="mb-8">
        <h2 className="font-display text-xl text-foreground">
          Búsquedas Pasadas
        </h2>
        <p className="font-sans text-xs font-light text-muted-foreground mt-1">
          Historial de {searches.length} búsqueda{searches.length !== 1 ? "s" : ""} realizadas
        </p>
      </div>

      {searches.map((search, si) => {
        const isExpanded = expandedId === search.id;

        return (
          <div key={search.id} className={`border-t border-border ${si === searches.length - 1 ? "border-b" : ""}`}>
            <button
              onClick={() => setExpandedId(isExpanded ? null : search.id)}
              className="w-full flex items-center justify-between px-0 py-5 text-left hover:opacity-80 transition-opacity"
            >
              <div>
                <p className="font-display text-sm text-foreground">
                  {search.filters.sector || "Todos los sectores"}
                  {search.filters.tierLabel && ` · ${search.filters.tierLabel}`}
                  {search.filters.location && ` · ${search.filters.location}`}
                </p>
                <p className="font-sans text-[11px] font-light text-muted-foreground mt-0.5">
                  {new Date(search.timestamp).toLocaleDateString("es-ES", {
                    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
                  })}
                  {" · "}
                  <span className="gold-text">{search.leads.length} resultados</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(search.id); }}
                  className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={1} />
                </button>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" strokeWidth={1} />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" strokeWidth={1} />
                )}
              </div>
            </button>

            {isExpanded && (
              <div className="pb-5 animate-fade-in">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left px-0 py-3 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Lead</th>
                      <th className="text-left px-4 py-3 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Empresa</th>
                      <th className="text-left px-4 py-3 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Sector</th>
                      <th className="text-center px-4 py-3 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Score</th>
                      <th className="text-center px-4 py-3 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Tier</th>
                      <th className="text-center px-4 py-3 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {search.leads.map((lead) => (
                      <tr key={lead.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                        <td className="px-0 py-3">
                          <div className="flex items-center gap-3">
                            <img src={lead.photo} alt={lead.name} className="h-8 w-8 rounded-full object-cover border border-border" />
                            <div>
                              <p className="font-display text-xs text-foreground">{lead.name}</p>
                              <p className="font-sans text-[10px] font-light text-muted-foreground">{lead.title}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-sans text-xs font-light text-foreground">{lead.company}</td>
                        <td className="px-4 py-3">
                          <span className="font-sans text-[10px] font-light text-muted-foreground">{lead.sector}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="font-display text-base gold-text">
                            {lead.ritScore >= 90 ? "AAA" : lead.ritScore >= 80 ? "AA" : "A"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`font-sans text-[11px] font-light ${
                            lead.tierLabel === "Ultra High" ? "gold-text" : "text-muted-foreground"
                          }`}>
                            {lead.tierLabel}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => setSelectedLead(lead)}
                            className="inline-flex items-center gap-1 border border-primary px-3 py-1.5 font-sans text-[10px] font-light text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            Ver Ficha
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}

      {selectedLead && (
        <>
          <div className="fixed inset-0 bg-background/80 z-40" onClick={() => setSelectedLead(null)} />
          <LeadDetail lead={selectedLead} onClose={() => setSelectedLead(null)} />
        </>
      )}
    </div>
  );
};

export default PastSearches;
