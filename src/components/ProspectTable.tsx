import { useState } from "react";
import type { Lead } from "@/data/leads";
import { saveLead, isLeadSaved } from "@/data/leads";
import { supabase } from "@/integrations/supabase/client";
import {
  Linkedin, Building2, MapPin, Zap, ShieldCheck, Clock, Check, Plus,
  Loader2, ChevronDown, ChevronUp, Crown, GraduationCap, Newspaper,
  Heart, DollarSign, Signal,
} from "lucide-react";
import { toast } from "sonner";
import InitialsAvatar from "./InitialsAvatar";

interface ProspectTableProps {
  leads: Lead[];
  onSaved?: () => void;
}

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

const ProspectTable = ({ leads, onSaved }: ProspectTableProps) => {
  const [enrichStatus, setEnrichStatus] = useState<Record<string, EnrichStatus>>({});
  const [enrichedData, setEnrichedData] = useState<Record<string, EnrichedData>>({});
  const [scoringData, setScoringData] = useState<Record<string, ScoringData>>({});
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(leads.filter((l) => isLeadSaved(l.id)).map((l) => l.id))
  );
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [enrichAllStatus, setEnrichAllStatus] = useState<"idle" | "running" | "done">("idle");

  const enrichLead = async (lead: Lead) => {
    setEnrichStatus((prev) => ({ ...prev, [lead.id]: "enriching" }));
    try {
      const { data, error } = await supabase.functions.invoke("enrich-profile", {
        body: {
          name: lead.name,
          company: lead.company,
          title: lead.title,
          location: lead.location,
          linkedinUrl: lead.linkedinUrl,
        },
      });

      if (error) throw error;

      const enriched: EnrichedData = {
        wealthSignals: data?.wealthSignals || [`Ejecutivo en ${lead.company}`],
        education: data?.education || "Información pendiente",
        interests: data?.interests || ["Inversiones", "Real estate"],
        recentNews: data?.recentNews || [`Activo como ${lead.title}`],
        aiSummary: data?.aiSummary || `${lead.name} es un perfil de interés para inversión inmobiliaria de lujo.`,
      };

      setEnrichedData((prev) => ({ ...prev, [lead.id]: enriched }));
      setEnrichStatus((prev) => ({ ...prev, [lead.id]: "enriched" }));

      // Auto-trigger scoring
      await scoreLead(lead, enriched);
    } catch (err) {
      console.error("Enrichment error:", err);
      // Fallback with basic data
      const fallback: EnrichedData = {
        wealthSignals: [`${lead.capitalVehicle}`, `${lead.sourceOfWealth}`],
        education: "Información no disponible",
        interests: ["Inversión inmobiliaria", "Diversificación de capital"],
        recentNews: [`Activo como ${lead.title} en ${lead.company}`],
        aiSummary: `${lead.name}, ${lead.title} en ${lead.company}. Perfil de interés con presupuesto ${lead.targetBudget}.`,
      };
      setEnrichedData((prev) => ({ ...prev, [lead.id]: fallback }));
      setEnrichStatus((prev) => ({ ...prev, [lead.id]: "enriched" }));
      await scoreLead(lead, fallback);
    }
  };

  const scoreLead = async (lead: Lead, enriched: EnrichedData) => {
    setEnrichStatus((prev) => ({ ...prev, [lead.id]: "scoring" }));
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

      setScoringData((prev) => ({ ...prev, [lead.id]: scoring }));
      setEnrichStatus((prev) => ({ ...prev, [lead.id]: "scored" }));
    } catch (err) {
      console.error("Scoring error:", err);
      const fallback: ScoringData = {
        relevance: lead.netWorthScore,
        intention: Math.max(50, lead.netWorthScore - 10),
        tier: lead.netWorthScore,
        ritScore: lead.netWorthScore,
        tierLabel: lead.tierLabel,
        aiSummary: enriched.aiSummary,
      };
      setScoringData((prev) => ({ ...prev, [lead.id]: fallback }));
      setEnrichStatus((prev) => ({ ...prev, [lead.id]: "scored" }));
    }
  };

  const handleEnrichAll = async () => {
    setEnrichAllStatus("running");
    for (const lead of leads) {
      if (!["enriched", "scoring", "scored"].includes(enrichStatus[lead.id] || "")) {
        await enrichLead(lead);
      }
    }
    setEnrichAllStatus("done");
  };

  const handleSave = (lead: Lead) => {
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
    setSavedIds((prev) => new Set(prev).add(lead.id));
    onSaved?.();
    toast.success(`${lead.name} guardado en CRM`);
  };

  const getStatus = (id: string): EnrichStatus => enrichStatus[id] || "idle";
  const scoredCount = leads.filter((l) => getStatus(l.id) === "scored").length;
  const enrichingCount = leads.filter((l) => ["enriching", "scoring"].includes(getStatus(l.id))).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">
            Perfiles encontrados <span className="gold-text">({leads.length})</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            {scoredCount === 0 && enrichingCount === 0
              ? "Paso 1 · Enriquece los perfiles para obtener inteligencia y scoring IA"
              : enrichingCount > 0
              ? `Analizando perfiles… ${scoredCount}/${leads.length} completados`
              : scoredCount < leads.length
              ? `${scoredCount}/${leads.length} perfiles analizados`
              : "Todos analizados · Guarda los mejores en tu CRM"}
          </p>
        </div>
        {enrichAllStatus !== "done" && (
          <button
            onClick={handleEnrichAll}
            disabled={enrichAllStatus === "running"}
            className="inline-flex items-center gap-2 rounded-lg border border-[hsl(var(--gold)/0.3)] bg-[hsl(var(--gold)/0.06)] px-5 py-2.5 text-xs font-medium text-gold hover:bg-[hsl(var(--gold)/0.12)] transition-all disabled:opacity-50"
          >
            {enrichAllStatus === "running" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Zap className="h-3.5 w-3.5" />
            )}
            Enriquecer todos
          </button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border overflow-x-auto bg-card/50 backdrop-blur-sm">
        <table className="w-full text-sm min-w-[1400px]">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="text-left px-5 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">Perfil</th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">Empresa</th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">Ubicación</th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">Presupuesto</th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">NW Score</th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">Señales Patrimonio</th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">Educación</th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">Intereses</th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">LinkedIn</th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">Scoring RIT</th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">Acción</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => {
              const status = getStatus(lead.id);
              const isExpanded = expandedId === lead.id && status === "scored";
              const scoring = scoringData[lead.id];
              const enriched = enrichedData[lead.id];

              return (
                <TableRow
                  key={lead.id}
                  lead={lead}
                  index={i}
                  status={status}
                  isExpanded={isExpanded}
                  scoring={scoring}
                  enriched={enriched}
                  isSaved={savedIds.has(lead.id)}
                  onToggleExpand={() =>
                    status === "scored" && setExpandedId(expandedId === lead.id ? null : lead.id)
                  }
                  onEnrich={() => enrichLead(lead)}
                  onSave={() => handleSave(lead)}
                />
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ─── Extracted Table Row Component ───

interface TableRowProps {
  lead: Lead;
  index: number;
  status: EnrichStatus;
  isExpanded: boolean;
  scoring?: ScoringData;
  enriched?: EnrichedData;
  isSaved: boolean;
  onToggleExpand: () => void;
  onEnrich: () => void;
  onSave: () => void;
}

const TableRow = ({ lead, index, status, isExpanded, scoring, enriched, isSaved, onToggleExpand, onEnrich, onSave }: TableRowProps) => (
  <>
    <tr
      className="border-b border-border/40 hover:bg-secondary/15 transition-colors animate-fade-in cursor-pointer"
      style={{ animationDelay: `${index * 30}ms` }}
      onClick={onToggleExpand}
    >
      {/* Profile */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <InitialsAvatar name={lead.name} size="md" className="ring-1 ring-border" />
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold text-foreground truncate">{lead.name}</p>
            <p className="text-[11px] text-muted-foreground truncate">{lead.title}</p>
          </div>
        </div>
      </td>

      {/* Company */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-1.5">
          <Building2 className="h-3 w-3 text-muted-foreground flex-shrink-0" />
          <span className="text-xs text-secondary-foreground truncate">{lead.company}</span>
        </div>
      </td>

      {/* Location */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3 w-3 text-muted-foreground flex-shrink-0" />
          <span className="text-[11px] text-muted-foreground truncate">{lead.location}</span>
        </div>
      </td>

      {/* Budget */}
      <td className="px-4 py-4 text-center">
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
          lead.targetBudget.includes("15M") ? "bg-[hsl(var(--gold)/0.1)] text-gold border border-[hsl(var(--gold)/0.2)]" :
          lead.targetBudget.includes("8–15M") ? "bg-[hsl(var(--gold)/0.06)] text-gold/80 border border-[hsl(var(--gold)/0.15)]" :
          "bg-secondary/50 text-secondary-foreground border border-border/60"
        }`}>
          <DollarSign className="h-2.5 w-2.5" />
          {lead.targetBudget}
        </span>
      </td>

      {/* NW Score */}
      <td className="px-4 py-4 text-center">
        <span className={`text-xs font-semibold ${
          lead.netWorthScore >= 90 ? "text-gold" : lead.netWorthScore >= 70 ? "text-secondary-foreground" : "text-muted-foreground"
        }`}>
          {lead.netWorthScore}
        </span>
      </td>

      {/* Wealth Signals */}
      <td className="px-4 py-4">
        {enriched ? (
          <div className="flex flex-wrap gap-1 max-w-[200px] animate-fade-in">
            {enriched.wealthSignals.slice(0, 3).map((s, idx) => (
              <span key={idx} className="inline-block rounded-full border border-[hsl(var(--gold)/0.2)] bg-[hsl(var(--gold)/0.05)] px-2 py-0.5 text-[9px] text-gold truncate max-w-[180px]">
                {s}
              </span>
            ))}
          </div>
        ) : (
          <span className="text-[10px] text-muted-foreground/30">—</span>
        )}
      </td>

      {/* Education */}
      <td className="px-4 py-4">
        {enriched ? (
          <p className="text-[11px] text-secondary-foreground max-w-[180px] truncate animate-fade-in">{enriched.education}</p>
        ) : (
          <span className="text-[10px] text-muted-foreground/30">—</span>
        )}
      </td>

      {/* Interests */}
      <td className="px-4 py-4">
        {enriched ? (
          <div className="flex flex-wrap gap-1 max-w-[180px] animate-fade-in">
            {enriched.interests.slice(0, 3).map((interest, idx) => (
              <span key={idx} className="inline-block rounded-full bg-secondary/60 border border-border/40 px-2 py-0.5 text-[9px] text-secondary-foreground truncate max-w-[160px]">
                {interest}
              </span>
            ))}
          </div>
        ) : (
          <span className="text-[10px] text-muted-foreground/30">—</span>
        )}
      </td>

      {/* LinkedIn */}
      <td className="px-4 py-4 text-center">
        <a
          href={lead.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-[hsl(210_80%_55%/0.08)] border border-[hsl(210_80%_55%/0.15)] text-[hsl(210_80%_55%)] hover:bg-[hsl(210_80%_55%/0.15)] transition-colors"
        >
          <Linkedin className="h-3.5 w-3.5" />
        </a>
      </td>

      {/* Scoring RIT */}
      <td className="px-4 py-4 text-center">
        {status === "idle" && (
          <button
            onClick={(e) => { e.stopPropagation(); onEnrich(); }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--gold)/0.25)] bg-[hsl(var(--gold)/0.04)] px-3 py-1.5 text-[10px] font-medium text-gold hover:bg-[hsl(var(--gold)/0.1)] transition-all"
          >
            <Zap className="h-3 w-3" /> Enriquecer
          </button>
        )}
        {status === "enriching" && (
          <div className="inline-flex items-center gap-1.5 text-[10px] text-gold/70">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Analizando…
          </div>
        )}
        {status === "enriched" && (
          <div className="inline-flex items-center gap-1.5 text-[10px] text-gold/70">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Scoring…
          </div>
        )}
        {status === "scoring" && (
          <div className="inline-flex items-center gap-1.5 text-[10px] text-gold/70">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> IA scoring…
          </div>
        )}
        {status === "scored" && scoring && (
          <div className="flex items-center justify-center gap-1.5">
            <span className="inline-flex items-center justify-center h-9 w-9 rounded-full gold-gradient text-xs font-bold text-primary-foreground">
              {scoring.ritScore}
            </span>
            {isExpanded ? <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" /> : <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />}
          </div>
        )}
      </td>

      {/* Action */}
      <td className="px-4 py-4 text-center">
        <div className="flex items-center justify-center gap-1.5">
          {isSaved ? (
            <span className="inline-flex items-center gap-1 text-[10px] text-gold"><Check className="h-3 w-3" /> En CRM</span>
          ) : (
            <button
              onClick={(e) => { e.stopPropagation(); onSave(); }}
              className="inline-flex items-center gap-1 rounded-lg border border-[hsl(var(--gold)/0.25)] bg-[hsl(var(--gold)/0.04)] px-3 py-1.5 text-[10px] font-medium text-gold hover:bg-[hsl(var(--gold)/0.1)] transition-all"
            >
              <Plus className="h-3 w-3" /> Guardar
            </button>
          )}
        </div>
      </td>
    </tr>

    {isExpanded && scoring && enriched && (
      <ExpandedDetail lead={lead} scoring={scoring} enriched={enriched} />
    )}
  </>
);

// ─── Expanded Detail Component ───

const ExpandedDetail = ({ lead, scoring, enriched }: { lead: Lead; scoring: ScoringData; enriched: EnrichedData }) => (
  <tr className="animate-fade-in">
    <td colSpan={11} className="px-5 py-0">
      <div className="mx-4 mb-4 rounded-xl border border-[hsl(var(--gold)/0.12)] bg-[hsl(var(--gold)/0.02)] p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* RIT Breakdown */}
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Scoring RIT</p>
            <div className="space-y-2">
              <ScoreBar label="Relevance" value={scoring.relevance} />
              <ScoreBar label="Intention" value={scoring.intention} />
              <ScoreBar label="Tier" value={scoring.tier} />
            </div>
            <div className="pt-2 border-t border-border/40 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className={`text-sm font-display font-bold ${
                  scoring.tierLabel === "Ultra High" ? "text-gold" : scoring.tierLabel === "High" ? "text-secondary-foreground" : "text-muted-foreground"
                }`}>{scoring.tierLabel}</span>
                <span className="inline-flex items-center gap-1 text-[10px] text-gold">
                  <ShieldCheck className="h-3 w-3" /> AI Scored
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">{lead.targetBudget} · {lead.capitalVehicle}</p>
              <p className="text-[11px] text-foreground font-medium">{lead.preferredZones}</p>
            </div>
          </div>

          {/* Interests + Wealth Signals */}
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium flex items-center gap-1.5">
              <Heart className="h-3 w-3 text-gold/60" /> Intereses
            </p>
            <ul className="space-y-1.5">
              {enriched.interests.map((interest, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[11px] text-secondary-foreground">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gold/50 flex-shrink-0" />
                  {interest}
                </li>
              ))}
            </ul>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium flex items-center gap-1.5 mt-4">
              <Crown className="h-3 w-3 text-gold/60" /> Señales de Patrimonio
            </p>
            <div className="flex flex-wrap gap-1.5">
              {enriched.wealthSignals.map((signal, idx) => (
                <span key={idx} className="inline-flex items-center rounded-full border border-[hsl(var(--gold)/0.2)] bg-[hsl(var(--gold)/0.05)] px-2.5 py-1 text-[10px] text-gold">
                  {signal}
                </span>
              ))}
            </div>
          </div>

          {/* Education + News + AI Summary */}
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium flex items-center gap-1.5">
              <GraduationCap className="h-3 w-3 text-gold/60" /> Educación
            </p>
            <p className="text-[11px] text-secondary-foreground leading-relaxed">{enriched.education}</p>

            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium flex items-center gap-1.5 mt-3">
              <Newspaper className="h-3 w-3 text-gold/60" /> Noticias
            </p>
            <ul className="space-y-1.5">
              {enriched.recentNews.map((news, idx) => {
                const urlMatch = news.match(/(https?:\/\/[^\s]+)/);
                const text = urlMatch ? news.replace(urlMatch[0], '').replace(/\s*[-–—]\s*$/, '').trim() : news;
                return (
                  <li key={idx} className="flex items-start gap-2 text-[11px] text-secondary-foreground">
                    <Newspaper className="h-3 w-3 text-muted-foreground/40 mt-0.5 flex-shrink-0" />
                    <span>
                      {text}
                      {urlMatch && (
                        <a href={urlMatch[0]} target="_blank" rel="noopener noreferrer" className="ml-1.5 text-gold/70 hover:text-gold underline underline-offset-2">
                          ver fuente
                        </a>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mt-3">Justificación IA</p>
            <p className="text-[11px] text-secondary-foreground leading-relaxed">{scoring.aiSummary}</p>
          </div>
        </div>
      </div>
    </td>
  </tr>
);

// ─── Score Bar Component ───

const ScoreBar = ({ label, value }: { label: string; value: number }) => {
  const color = value >= 90 ? "bg-[hsl(var(--gold))]" : value >= 80 ? "bg-[hsl(var(--gold-dim))]" : "bg-muted-foreground/40";
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-[10px] text-muted-foreground w-16">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-secondary/60">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${value}%` }} />
      </div>
      <span className={`text-[11px] font-medium ${
        value >= 90 ? "text-gold" : value >= 80 ? "text-[hsl(var(--gold-dim))]" : "text-muted-foreground"
      }`}>{value}</span>
    </div>
  );
};

export default ProspectTable;
