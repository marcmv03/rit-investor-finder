import { useState } from "react";
import type { Lead } from "@/data/leads";
import { saveLead, isLeadSaved } from "@/data/leads";
import {
  Linkedin,
  Building2,
  MapPin,
  Zap,
  ShieldCheck,
  Clock,
  Check,
  Plus,
  Loader2,
  ChevronDown,
  ChevronUp,
  Crown,
  GraduationCap,
  Newspaper,
  Heart,
} from "lucide-react";
import { toast } from "sonner";

interface ProspectTableProps {
  leads: Lead[];
  onSaved?: () => void;
}

type EnrichStatus = "idle" | "enriching" | "enriched";

const ProspectTable = ({ leads, onSaved }: ProspectTableProps) => {
  const [enrichStatus, setEnrichStatus] = useState<Record<string, EnrichStatus>>({});
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(leads.filter((l) => isLeadSaved(l.id)).map((l) => l.id))
  );
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [enrichAllStatus, setEnrichAllStatus] = useState<"idle" | "running" | "done">("idle");

  const enrichLead = (id: string) =>
    new Promise<void>((resolve) => {
      setEnrichStatus((prev) => ({ ...prev, [id]: "enriching" }));
      setTimeout(() => {
        setEnrichStatus((prev) => ({ ...prev, [id]: "enriched" }));
        resolve();
      }, 800 + Math.random() * 600);
    });

  const handleEnrichAll = async () => {
    setEnrichAllStatus("running");
    for (const lead of leads) {
      if (enrichStatus[lead.id] !== "enriched") {
        await enrichLead(lead.id);
      }
    }
    setEnrichAllStatus("done");
  };

  const handleSave = (lead: Lead) => {
    saveLead(lead);
    setSavedIds((prev) => new Set(prev).add(lead.id));
    onSaved?.();
    toast.success(`${lead.name} guardado en CRM`);
  };

  const getStatus = (id: string): EnrichStatus => enrichStatus[id] || "idle";
  const enrichedCount = leads.filter((l) => getStatus(l.id) === "enriched").length;

  const getScoreLabel = (score: number): string => {
    if (score >= 90) return "AAA";
    if (score >= 80) return "AA";
    if (score >= 70) return "A";
    return "B";
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-display text-xl text-foreground">
            Perfiles encontrados ({leads.length})
          </h2>
          <p className="font-sans text-xs font-light text-muted-foreground mt-1">
            {enrichedCount === 0
              ? "Revisa los perfiles y enriquece para obtener scoring"
              : enrichedCount < leads.length
              ? `${enrichedCount}/${leads.length} perfiles enriquecidos`
              : "Todos enriquecidos · Guarda los mejores en tu CRM"}
          </p>
        </div>
        {enrichAllStatus !== "done" && (
          <button
            onClick={handleEnrichAll}
            disabled={enrichAllStatus === "running"}
            className="inline-flex items-center gap-2 border border-primary text-primary px-5 py-2.5 font-sans text-[10px] font-light uppercase tracking-[0.15em] hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50"
          >
            {enrichAllStatus === "running" ? (
              <Loader2 className="h-3 w-3 animate-spin" strokeWidth={1.5} />
            ) : (
              <Zap className="h-3 w-3" strokeWidth={1} />
            )}
            Enriquecer todos
          </button>
        )}
      </div>

      {/* Table */}
      <div className="border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3.5 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Lead</th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Empresa</th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Wealth Signals</th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Ubicación</th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Score</th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">Acción</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => {
              const status = getStatus(lead.id);
              const isExpanded = expandedId === lead.id && status === "enriched";

              return (
                <>
                  <tr
                    key={lead.id}
                    className="border-b border-border hover:bg-secondary/30 transition-colors animate-fade-in cursor-pointer"
                    style={{ animationDelay: `${i * 40}ms` }}
                    onClick={() =>
                      status === "enriched" && setExpandedId(expandedId === lead.id ? null : lead.id)
                    }
                  >
                    {/* Lead */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={lead.photo}
                          alt={lead.name}
                          className="h-9 w-9 rounded-full object-cover border border-border"
                        />
                        <div className="min-w-0">
                          <p className="font-display text-sm text-foreground truncate">{lead.name}</p>
                          <p className="font-sans text-[10px] font-light text-muted-foreground truncate">{lead.title}</p>
                        </div>
                      </div>
                    </td>

                    {/* Company */}
                    <td className="px-4 py-4">
                      <span className="font-sans text-xs font-light text-foreground">{lead.company}</span>
                    </td>

                    {/* Wealth Signals */}
                    <td className="px-4 py-4">
                      {status === "enriched" ? (
                        <div className="flex flex-wrap gap-1">
                          {lead.wealthSignals.slice(0, 2).map((s, idx) => (
                            <span key={idx} className="inline-flex border border-border px-2 py-0.5 text-[9px] font-sans font-light text-muted-foreground">
                              {s.length > 25 ? s.slice(0, 25) + "…" : s}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="font-sans text-[10px] font-light text-muted-foreground/40">—</span>
                      )}
                    </td>

                    {/* Location */}
                    <td className="px-4 py-4">
                      <span className="font-sans text-[11px] font-light text-muted-foreground">{lead.location}</span>
                    </td>

                    {/* Score */}
                    <td className="px-4 py-4 text-center">
                      {status === "idle" && (
                        <button
                          onClick={(e) => { e.stopPropagation(); enrichLead(lead.id); }}
                          className="inline-flex items-center gap-1.5 border border-primary px-3 py-1.5 text-[10px] font-sans font-light text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Zap className="h-3 w-3" strokeWidth={1} /> Enriquecer
                        </button>
                      )}
                      {status === "enriching" && (
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-sans font-light text-primary">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.5} />
                          Analizando…
                        </div>
                      )}
                      {status === "enriched" && (
                        <div className="flex items-center justify-center gap-2">
                          <span className="font-display text-lg gold-text">{getScoreLabel(lead.ritScore)}</span>
                          <span className="font-sans text-[10px] font-light text-muted-foreground">{lead.ritScore}/100</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1} />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1} />
                          )}
                        </div>
                      )}
                    </td>

                    {/* Action */}
                    <td className="px-4 py-4 text-center">
                      {status === "enriched" ? (
                        savedIds.has(lead.id) ? (
                          <span className="inline-flex items-center gap-1 font-sans text-[10px] font-light text-primary">
                            <Check className="h-3 w-3" strokeWidth={1.5} /> En CRM
                          </span>
                        ) : (
                          <button
                            onClick={(e) => { e.stopPropagation(); handleSave(lead); }}
                            className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1.5 font-sans text-[10px] font-light hover:opacity-90 transition-opacity"
                          >
                            <Plus className="h-3 w-3" strokeWidth={1.5} /> Guardar
                          </button>
                        )
                      ) : (
                        <span className="font-sans text-[10px] font-light text-muted-foreground/40">—</span>
                      )}
                    </td>
                  </tr>

                  {/* Expanded detail */}
                  {isExpanded && (
                    <tr key={`${lead.id}-detail`} className="animate-fade-in">
                      <td colSpan={6} className="px-5 py-0">
                        <div className="border-t border-b divider-gold py-6 mx-4 mb-2">
                          <div className="grid grid-cols-3 gap-8">
                            {/* RIT Breakdown */}
                            <div className="space-y-3">
                              <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground">
                                Scoring RIT
                              </p>
                              <div className="space-y-2">
                                <ScoreBar label="Relevance" value={lead.relevance} />
                                <ScoreBar label="Intention" value={lead.intention} />
                                <ScoreBar label="Tier" value={lead.tier} />
                              </div>
                              <div className="pt-3 border-t border-border space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className={`font-display text-sm ${
                                    lead.tierLabel === "Ultra High" ? "gold-text" : "text-foreground"
                                  }`}>{lead.tierLabel}</span>
                                  {lead.assetVerified ? (
                                    <span className="inline-flex items-center gap-1 font-sans text-[9px] font-light text-primary">
                                      <ShieldCheck className="h-3 w-3" strokeWidth={1} /> Verified
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 font-sans text-[9px] font-light text-muted-foreground">
                                      <Clock className="h-3 w-3" strokeWidth={1} /> Pending
                                    </span>
                                  )}
                                </div>
                                <p className="font-sans text-[11px] font-light text-muted-foreground">{lead.netWorthRange}</p>
                                <p className="font-sans text-[11px] font-light text-foreground">{lead.interestZone}</p>
                              </div>
                            </div>

                            {/* Interests & Education */}
                            <div className="space-y-5">
                              <div className="space-y-2">
                                <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground">
                                  Intereses Principales
                                </p>
                                <ul className="space-y-1">
                                  {lead.interests.map((interest, idx) => (
                                    <li key={idx} className="flex items-start gap-2 font-sans text-[11px] font-light text-foreground">
                                      <span className="mt-1.5 h-1 w-1 bg-primary flex-shrink-0" />
                                      {interest}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="space-y-2">
                                <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground">
                                  Educación
                                </p>
                                <p className="font-sans text-[11px] font-light text-foreground leading-relaxed">
                                  {lead.education}
                                </p>
                              </div>
                            </div>

                            {/* Wealth Signals, News & AI */}
                            <div className="space-y-5">
                              <div className="space-y-2">
                                <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground">
                                  Señales de Patrimonio
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {lead.wealthSignals.map((signal, idx) => (
                                    <span key={idx} className="inline-flex border border-border px-2 py-0.5 font-sans text-[9px] font-light text-foreground">
                                      {signal}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="space-y-2">
                                <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground">
                                  Noticias Recientes
                                </p>
                                <ul className="space-y-1">
                                  {lead.recentNews.map((news, idx) => (
                                    <li key={idx} className="font-sans text-[10px] font-light text-muted-foreground leading-relaxed">
                                      — {news}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="space-y-2">
                                <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground">
                                  Justificación IA
                                </p>
                                <p className="font-sans text-[11px] font-light text-muted-foreground leading-relaxed italic">
                                  {lead.aiSummary}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ScoreBar = ({ label, value }: { label: string; value: number }) => (
  <div className="flex items-center gap-2.5">
    <span className="font-sans text-[10px] font-light text-muted-foreground w-16">{label}</span>
    <div className="flex-1 h-[1px] bg-border">
      <div className="h-full bg-primary transition-all" style={{ width: `${value}%` }} />
    </div>
    <span className={`font-sans text-[10px] font-light ${value >= 90 ? "gold-text" : "text-muted-foreground"}`}>
      {value}
    </span>
  </div>
);

export default ProspectTable;
