import { useState, useEffect } from "react";
import { Clock, Search, ChevronDown, ChevronUp, Zap, Eye, Trash2, Loader2, Check, Plus } from "lucide-react";
import type { Lead } from "@/data/leads";
import { getSavedSearches, deleteSavedSearch, saveLead, isLeadSaved, type SavedSearch } from "@/data/leads";
import { supabase } from "@/integrations/supabase/client";
import LeadDetail from "./LeadDetail";
import InitialsAvatar from "./InitialsAvatar";
import { toast } from "sonner";

type EnrichStatus = "idle" | "enriching" | "enriched" | "scoring" | "scored";

interface EnrichedData {
  wealthSignals: string[];
  education: string;
  interests: string[];
  recentNews: string[];
  aiSummary: string;
}

interface ScoringData {
  relevance: number;
  intention: number;
  tier: number;
  ritScore: number;
  tierLabel: "Ultra High" | "High" | "Medium";
  aiSummary: string;
}

const PastSearches = () => {
  const [searches, setSearches] = useState<SavedSearch[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [enrichStatus, setEnrichStatus] = useState<Record<string, EnrichStatus>>({});
  const [enrichedData, setEnrichedData] = useState<Record<string, EnrichedData>>({});
  const [scoringData, setScoringData] = useState<Record<string, ScoringData>>({});
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setSearches(getSavedSearches());
    // Collect already-saved IDs
    const saved = new Set<string>();
    getSavedSearches().forEach(s => s.leads.forEach(l => { if (isLeadSaved(l.id)) saved.add(l.id); }));
    setSavedIds(saved);
  }, []);

  const handleDelete = (id: string) => {
    deleteSavedSearch(id);
    setSearches(getSavedSearches());
  };

  const enrichLead = async (lead: Lead) => {
    setEnrichStatus(prev => ({ ...prev, [lead.id]: "enriching" }));
    try {
      const { data, error } = await supabase.functions.invoke("enrich-profile", {
        body: { name: lead.name, company: lead.company, title: lead.title, location: lead.location, linkedinUrl: lead.linkedinUrl },
      });
      if (error) throw error;

      const enriched: EnrichedData = {
        wealthSignals: data?.wealthSignals || [`Ejecutivo en ${lead.company}`],
        education: data?.education || "Información pendiente",
        interests: data?.interests || ["Inversiones", "Real estate"],
        recentNews: data?.recentNews || [`Activo como ${lead.title}`],
        aiSummary: data?.aiSummary || `${lead.name} es un perfil de interés para inversión inmobiliaria de lujo.`,
      };
      setEnrichedData(prev => ({ ...prev, [lead.id]: enriched }));
      setEnrichStatus(prev => ({ ...prev, [lead.id]: "enriched" }));
      await scoreLead(lead, enriched);
    } catch {
      const fallback: EnrichedData = {
        wealthSignals: [`${lead.capitalVehicle}`, `${lead.sourceOfWealth}`],
        education: "Información no disponible",
        interests: ["Inversión inmobiliaria", "Diversificación de capital"],
        recentNews: [`Activo como ${lead.title} en ${lead.company}`],
        aiSummary: `${lead.name}, ${lead.title} en ${lead.company}. Perfil de interés con presupuesto ${lead.targetBudget}.`,
      };
      setEnrichedData(prev => ({ ...prev, [lead.id]: fallback }));
      setEnrichStatus(prev => ({ ...prev, [lead.id]: "enriched" }));
      await scoreLead(lead, fallback);
    }
  };

  const scoreLead = async (lead: Lead, enriched: EnrichedData) => {
    setEnrichStatus(prev => ({ ...prev, [lead.id]: "scoring" }));
    try {
      const { data, error } = await supabase.functions.invoke("score-profile", {
        body: { lead, enrichedData: enriched },
      });
      if (error) throw error;
      const scoring: ScoringData = {
        relevance: data?.relevance || lead.netWorthScore,
        intention: data?.intention || Math.max(50, lead.netWorthScore - 10),
        tier: data?.tier || lead.netWorthScore,
        ritScore: data?.ritScore || lead.netWorthScore,
        tierLabel: data?.tierLabel || lead.tierLabel,
        aiSummary: data?.aiSummary || enriched.aiSummary,
      };
      setScoringData(prev => ({ ...prev, [lead.id]: scoring }));
      setEnrichStatus(prev => ({ ...prev, [lead.id]: "scored" }));
      toast.success(`${lead.name} enriquecido y puntuado`);
    } catch {
      const fallback: ScoringData = {
        relevance: lead.netWorthScore,
        intention: Math.max(50, lead.netWorthScore - 10),
        tier: lead.netWorthScore,
        ritScore: lead.netWorthScore,
        tierLabel: lead.tierLabel,
        aiSummary: enriched.aiSummary,
      };
      setScoringData(prev => ({ ...prev, [lead.id]: fallback }));
      setEnrichStatus(prev => ({ ...prev, [lead.id]: "scored" }));
    }
  };

  const handleSaveLead = (lead: Lead) => {
    const scoring = scoringData[lead.id];
    const enriched = enrichedData[lead.id];
    const savedLead: Lead = {
      ...lead,
      enriched: !!enriched,
      ritScore: scoring?.ritScore || lead.ritScore,
      relevance: scoring?.relevance || lead.relevance,
      intention: scoring?.intention || lead.intention,
      tier: scoring?.tier || lead.tier,
      tierLabel: scoring?.tierLabel || lead.tierLabel,
      aiSummary: scoring?.aiSummary || lead.aiSummary,
      interests: enriched?.interests || lead.interests,
      wealthSignals: enriched?.wealthSignals || lead.wealthSignals,
      education: enriched?.education || lead.education,
      recentNews: enriched?.recentNews || lead.recentNews,
    };
    saveLead(savedLead);
    setSavedIds(prev => new Set(prev).add(lead.id));
    toast.success(`${lead.name} guardado en CRM`);
  };

  const getStatus = (id: string): EnrichStatus => enrichStatus[id] || "idle";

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
              <div className="border-t border-border/40 animate-fade-in overflow-x-auto">
                <table className="w-full text-sm min-w-[1100px]">
                  <thead>
                    <tr className="bg-secondary/20">
                      <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Perfil</th>
                      <th className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Empresa</th>
                      <th className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Sector</th>
                      <th className="text-center px-4 py-3 text-[10px] uppercase tracking-widest text-muted-foreground font-medium">NW Score</th>
                      <th className="text-center px-4 py-3 text-[10px] uppercase tracking-widest text-muted-foreground font-medium">RIT Score</th>
                      <th className="text-center px-4 py-3 text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Tier</th>
                      <th className="text-center px-4 py-3 text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {search.leads.map((lead) => {
                      const status = getStatus(lead.id);
                      const scoring = scoringData[lead.id];
                      const isSaved = savedIds.has(lead.id);

                      return (
                        <tr
                          key={lead.id}
                          className="border-t border-border/20 hover:bg-secondary/10 transition-colors"
                        >
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              <InitialsAvatar name={lead.name} size="sm" className="ring-1 ring-border" />
                              <div>
                                <p className="font-display text-xs font-semibold text-foreground">{lead.name}</p>
                                <p className="text-[10px] text-muted-foreground">{lead.title}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-xs text-secondary-foreground">{lead.company}</td>
                          <td className="px-4 py-3">
                            <span className="inline-flex rounded-full bg-secondary/50 border border-border/60 px-2 py-0.5 text-[10px] text-secondary-foreground">
                              {lead.sector}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`text-xs font-semibold ${
                              lead.netWorthScore >= 90 ? "text-gold" : lead.netWorthScore >= 70 ? "text-secondary-foreground" : "text-muted-foreground"
                            }`}>
                              {lead.netWorthScore}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {status === "idle" && (
                              <button
                                onClick={() => enrichLead(lead)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[hsl(var(--gold)/0.25)] bg-[hsl(var(--gold)/0.04)] px-3 py-1.5 text-[10px] font-medium text-gold hover:bg-[hsl(var(--gold)/0.1)] transition-all"
                              >
                                <Zap className="h-3 w-3" /> Enriquecer
                              </button>
                            )}
                            {(status === "enriching" || status === "enriched" || status === "scoring") && (
                              <div className="inline-flex items-center gap-1.5 text-[10px] text-gold/70">
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                {status === "enriching" ? "Perplexity…" : "Scoring…"}
                              </div>
                            )}
                            {status === "scored" && scoring && (
                              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full gold-gradient text-[11px] font-bold text-primary-foreground">
                                {scoring.ritScore}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {status === "scored" && scoring ? (
                              <span className={`text-[11px] font-display font-semibold ${
                                scoring.tierLabel === "Ultra High" ? "text-gold" :
                                scoring.tierLabel === "High" ? "text-secondary-foreground" : "text-muted-foreground"
                              }`}>
                                {scoring.tierLabel}
                              </span>
                            ) : (
                              <span className={`text-[11px] font-display font-semibold ${
                                lead.tierLabel === "Ultra High" ? "text-gold" :
                                lead.tierLabel === "High" ? "text-secondary-foreground" : "text-muted-foreground"
                              }`}>
                                {lead.tierLabel}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => setSelectedLead(lead)}
                                className="inline-flex items-center gap-1 rounded-lg border border-border/60 bg-secondary/30 px-2.5 py-1.5 text-[10px] font-medium text-secondary-foreground hover:bg-secondary/60 transition-all"
                              >
                                <Eye className="h-3 w-3" />
                              </button>
                              {isSaved ? (
                                <span className="inline-flex items-center gap-1 text-[10px] text-gold">
                                  <Check className="h-3 w-3" /> CRM
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleSaveLead(lead)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-[hsl(var(--gold)/0.25)] bg-[hsl(var(--gold)/0.04)] px-2.5 py-1.5 text-[10px] font-medium text-gold hover:bg-[hsl(var(--gold)/0.1)] transition-all"
                                >
                                  <Plus className="h-3 w-3" /> Guardar
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}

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

export default PastSearches;
