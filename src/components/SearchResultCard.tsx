import { useState } from "react";
import { Sparkles, Save, Check, Eye, Loader2, Crown, GraduationCap, Heart } from "lucide-react";
import type { Lead } from "@/data/leads";
import { saveLead, isLeadSaved } from "@/data/leads";
import RitRing from "./RitRing";
import InitialsAvatar from "./InitialsAvatar";
import { toast } from "sonner";

interface SearchResultCardProps {
  lead: Lead;
  index: number;
  onViewDetail: (lead: Lead) => void;
  onSaved?: () => void;
}

const SearchResultCard = ({ lead, index, onViewDetail, onSaved }: SearchResultCardProps) => {
  const [saved, setSaved] = useState(isLeadSaved(lead.id));
  const [enriching, setEnriching] = useState(false);
  const [enriched, setEnriched] = useState(false);

  const handleEnrich = () => {
    setEnriching(true);
    // Simulate enrichment delay
    setTimeout(() => {
      setEnriching(false);
      setEnriched(true);
      toast.success(`Perfil de ${lead.name} enriquecido con datos RIT`);
    }, 1500);
  };

  const handleSave = () => {
    saveLead(lead);
    setSaved(true);
    toast.success(`${lead.name} guardado en tu pipeline`);
    onSaved?.();
  };

  return (
    <div
      className="glass-card rounded-lg p-5 animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start gap-4">
        {/* Photo */}
        <img
          src={lead.photo}
          alt={lead.name}
          className="h-14 w-14 rounded-full object-cover ring-2 ring-border shrink-0"
        />

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-foreground">{lead.name}</h3>
              <p className="text-sm text-muted-foreground">{lead.title} · <span className="text-gold-dim">{lead.company}</span></p>
              <p className="text-xs text-muted-foreground mt-0.5">{lead.location} → {lead.interestZone}</p>
            </div>

            {/* RIT only visible after enrichment */}
            {enriched && <RitRing score={lead.ritScore} size={56} />}
          </div>

          {/* Enriched details */}
          {enriched && (
            <div className="mt-3 space-y-3">
              {/* Scoring row */}
              <div className="p-3 rounded-md bg-secondary/40 border border-border/50">
                <div className="grid grid-cols-3 gap-4 text-center text-xs mb-2">
                  <div>
                    <span className="text-muted-foreground block">Relevance</span>
                    <span className="text-foreground font-semibold text-sm">{lead.relevance}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Intention</span>
                    <span className="text-foreground font-semibold text-sm">{lead.intention}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Tier</span>
                    <span className="text-gold font-semibold text-sm">{lead.tierLabel}</span>
                  </div>
                </div>
              </div>

              {/* Wealth Signals */}
              <div className="p-3 rounded-md bg-[hsl(var(--gold)/0.03)] border border-[hsl(var(--gold)/0.1)]">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2 flex items-center gap-1.5">
                  <Crown className="h-3 w-3 text-gold/60" /> Señales de Patrimonio
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {lead.wealthSignals.slice(0, 3).map((signal, idx) => (
                    <span key={idx} className="inline-flex items-center rounded-full border border-[hsl(var(--gold)/0.2)] bg-[hsl(var(--gold)/0.05)] px-2 py-0.5 text-[10px] text-gold">
                      {signal}
                    </span>
                  ))}
                </div>
              </div>

              {/* Education + Interests row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-md bg-secondary/30 border border-border/40">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-1.5 flex items-center gap-1.5">
                    <GraduationCap className="h-3 w-3 text-gold/60" /> Educación
                  </p>
                  <p className="text-[11px] text-secondary-foreground leading-relaxed">{lead.education}</p>
                </div>
                <div className="p-3 rounded-md bg-secondary/30 border border-border/40">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-1.5 flex items-center gap-1.5">
                    <Heart className="h-3 w-3 text-gold/60" /> Intereses
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {lead.interests.slice(0, 3).map((interest, idx) => (
                      <span key={idx} className="text-[10px] text-secondary-foreground">
                        {idx > 0 && "·"} {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-xs text-secondary-foreground leading-relaxed line-clamp-2">{lead.aiSummary}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 mt-3">
            {!enriched ? (
              <button
                onClick={handleEnrich}
                disabled={enriching}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gold/10 border border-gold/20 px-3 py-1.5 text-xs font-medium text-gold hover:bg-gold/20 transition-colors disabled:opacity-60"
              >
                {enriching ? (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Enriqueciendo...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3 w-3" />
                    Enriquecer perfil
                  </>
                )}
              </button>
            ) : (
              <>
                <button
                  onClick={() => onViewDetail(lead)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-secondary border border-border px-3 py-1.5 text-xs font-medium text-secondary-foreground hover:bg-secondary/80 transition-colors"
                >
                  <Eye className="h-3 w-3" />
                  Ver detalle
                </button>
                <button
                  onClick={handleSave}
                  disabled={saved}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    saved
                      ? "bg-gold/10 text-gold cursor-default"
                      : "gold-gradient text-primary-foreground hover:opacity-90"
                  }`}
                >
                  {saved ? (
                    <>
                      <Check className="h-3 w-3" />
                      Guardado
                    </>
                  ) : (
                    <>
                      <Save className="h-3 w-3" />
                      Guardar lead
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultCard;
