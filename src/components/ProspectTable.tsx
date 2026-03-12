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

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">
            Perfiles encontrados <span className="gold-text">({leads.length})</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            {enrichedCount === 0
              ? "Paso 1 · Revisa los perfiles y enriquece para obtener scoring"
              : enrichedCount < leads.length
              ? `Paso 2 · ${enrichedCount}/${leads.length} perfiles enriquecidos`
              : "Todos enriquecidos · Guarda los mejores en tu CRM"}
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
      <div className="rounded-xl border border-border overflow-hidden bg-card/50 backdrop-blur-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="text-left px-5 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Perfil
              </th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Empresa
              </th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Sector
              </th>
              <th className="text-left px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Ubicación
              </th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                LinkedIn
              </th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Scoring
              </th>
              <th className="text-center px-4 py-3.5 font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Acción
              </th>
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
                    className="border-b border-border/40 hover:bg-secondary/15 transition-colors animate-fade-in cursor-pointer"
                    style={{ animationDelay: `${i * 50}ms` }}
                    onClick={() =>
                      status === "enriched" &&
                      setExpandedId(expandedId === lead.id ? null : lead.id)
                    }
                  >
                    {/* Profile */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={lead.photo}
                          alt={lead.name}
                          className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
                        />
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold text-foreground truncate">
                            {lead.name}
                          </p>
                          <p className="text-[11px] text-muted-foreground truncate">{lead.title}</p>
                        </div>
                      </div>
                    </td>

                    {/* Company */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        <span className="text-xs text-secondary-foreground truncate">
                          {lead.company}
                        </span>
                      </div>
                    </td>

                    {/* Sector */}
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center rounded-full bg-secondary/50 border border-border/60 px-2.5 py-0.5 text-[10px] text-secondary-foreground">
                        {lead.sector}
                      </span>
                    </td>

                    {/* Location */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        <span className="text-[11px] text-muted-foreground truncate">
                          {lead.location}
                        </span>
                      </div>
                    </td>

                    {/* LinkedIn */}
                    <td className="px-4 py-4 text-center">
                      <a
                        href={`https://linkedin.com/in/${lead.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z-]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-[hsl(210_80%_55%/0.08)] border border-[hsl(210_80%_55%/0.15)] text-[hsl(210_80%_55%)] hover:bg-[hsl(210_80%_55%/0.15)] transition-colors"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                      </a>
                    </td>

                    {/* Scoring */}
                    <td className="px-4 py-4 text-center">
                      {status === "idle" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            enrichLead(lead.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[hsl(var(--gold)/0.25)] bg-[hsl(var(--gold)/0.04)] px-3 py-1.5 text-[10px] font-medium text-gold hover:bg-[hsl(var(--gold)/0.1)] transition-all"
                        >
                          <Zap className="h-3 w-3" /> Enriquecer
                        </button>
                      )}
                      {status === "enriching" && (
                        <div className="inline-flex items-center gap-1.5 text-[10px] text-gold/70">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Analizando…
                        </div>
                      )}
                      {status === "enriched" && (
                        <div className="flex items-center justify-center gap-1.5">
                          <span className="inline-flex items-center justify-center h-9 w-9 rounded-full gold-gradient text-xs font-bold text-primary-foreground">
                            {lead.ritScore}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                          )}
                        </div>
                      )}
                    </td>

                    {/* Action */}
                    <td className="px-4 py-4 text-center">
                      {status === "enriched" ? (
                        savedIds.has(lead.id) ? (
                          <span className="inline-flex items-center gap-1 text-[10px] text-gold">
                            <Check className="h-3 w-3" /> En CRM
                          </span>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSave(lead);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg gold-gradient px-3 py-1.5 text-[10px] font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
                          >
                            <Plus className="h-3 w-3" /> Guardar
                          </button>
                        )
                      ) : (
                        <span className="text-[10px] text-muted-foreground/40">—</span>
                      )}
                    </td>
                  </tr>

                  {isExpanded && (
                    <tr key={`${lead.id}-detail`} className="animate-fade-in">
                      <td colSpan={7} className="px-5 py-0">
                        <div className="mx-4 mb-4 rounded-xl border border-[hsl(var(--gold)/0.12)] bg-[hsl(var(--gold)/0.02)] p-6">
                          <div className="grid grid-cols-3 gap-6">
                            {/* RIT Breakdown */}
                            <div className="space-y-3">
                              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                                Scoring RIT
                              </p>
                              <div className="space-y-2">
                                <ScoreBar label="Relevance" value={lead.relevance} />
                                <ScoreBar label="Intention" value={lead.intention} />
                                <ScoreBar label="Tier" value={lead.tier} />
                              </div>
                              <div className="pt-2 border-t border-border/40 space-y-1.5">
                                <div className="flex items-center gap-2">
                                  <span className={`text-sm font-display font-bold ${
                                    lead.tierLabel === "Ultra High" ? "text-gold" : lead.tierLabel === "High" ? "text-secondary-foreground" : "text-muted-foreground"
                                  }`}>{lead.tierLabel}</span>
                                  {lead.assetVerified ? (
                                    <span className="inline-flex items-center gap-1 text-[10px] text-gold">
                                      <ShieldCheck className="h-3 w-3" /> Verified
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                                      <Clock className="h-3 w-3" /> Pending
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-muted-foreground">{lead.netWorthRange}</p>
                                <p className="text-[11px] text-foreground font-medium">{lead.interestZone}</p>
                              </div>
                            </div>

                            {/* Interests */}
                            <div className="space-y-3">
                              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium flex items-center gap-1.5">
                                <Heart className="h-3 w-3 text-gold/60" /> Intereses Principales
                              </p>
                              <ul className="space-y-1.5">
                                {lead.interests.map((interest, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-[11px] text-secondary-foreground">
                                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gold/50 flex-shrink-0" />
                                    {interest}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Wealth Signals */}
                            <div className="space-y-3">
                              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium flex items-center gap-1.5">
                                <Crown className="h-3 w-3 text-gold/60" /> Señales de Alto Patrimonio
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {lead.wealthSignals.map((signal, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center rounded-full border border-[hsl(var(--gold)/0.2)] bg-[hsl(var(--gold)/0.05)] px-2.5 py-1 text-[10px] text-gold"
                                  >
                                    {signal}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Education */}
                            <div className="space-y-3">
                              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium flex items-center gap-1.5">
                                <GraduationCap className="h-3 w-3 text-gold/60" /> Educación
                              </p>
                              <p className="text-[11px] text-secondary-foreground leading-relaxed">
                                {lead.education}
                              </p>
                            </div>

                            {/* Recent News */}
                            <div className="space-y-3">
                              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium flex items-center gap-1.5">
                                <Newspaper className="h-3 w-3 text-gold/60" /> Noticias Recientes
                              </p>
                              <ul className="space-y-1.5">
                                {lead.recentNews.map((news, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-[11px] text-secondary-foreground">
                                    <Newspaper className="h-3 w-3 text-muted-foreground/40 mt-0.5 flex-shrink-0" />
                                    {news}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* AI Summary */}
                            <div className="space-y-3">
                              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                                Justificación IA
                              </p>
                              <p className="text-[11px] text-secondary-foreground leading-relaxed">
                                {lead.aiSummary}
                              </p>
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

const ScoreBar = ({ label, value }: { label: string; value: number }) => {
  const color =
    value >= 90
      ? "bg-[hsl(var(--gold))]"
      : value >= 80
      ? "bg-[hsl(var(--gold-dim))]"
      : "bg-muted-foreground/40";
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-[10px] text-muted-foreground w-16">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-secondary/60">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${value}%` }} />
      </div>
      <span
        className={`text-[11px] font-medium ${
          value >= 90 ? "text-gold" : value >= 80 ? "text-[hsl(var(--gold-dim))]" : "text-muted-foreground"
        }`}
      >
        {value}
      </span>
    </div>
  );
};

export default ProspectTable;
