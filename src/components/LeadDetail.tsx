import { X, MapPin, Building2, ShieldCheck, GraduationCap, Newspaper, Heart, Crown } from "lucide-react";
import type { Lead } from "@/data/leads";

interface LeadDetailProps {
  lead: Lead;
  onClose: () => void;
}

const ScoreBar = ({ label, value }: { label: string; value: number }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between">
      <span className="font-sans text-[10px] font-light text-muted-foreground">{label}</span>
      <span className="font-sans text-[10px] font-light text-foreground">{value}</span>
    </div>
    <div className="h-[1px] w-full bg-border">
      <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${value}%` }} />
    </div>
  </div>
);

const LeadDetail = ({ lead, onClose }: LeadDetailProps) => {
  const scoreLabel = lead.ritScore >= 90 ? "AAA" : lead.ritScore >= 80 ? "AA" : lead.ritScore >= 70 ? "A" : "B";

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-background border-l border-border z-50 overflow-y-auto animate-slide-in-right">
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <p className="font-sans text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground">
            Ficha del Lead
          </p>
          <button onClick={onClose} className="p-2 text-muted-foreground hover:text-foreground transition-colors">
            <X className="h-4 w-4" strokeWidth={1} />
          </button>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-4 mb-8">
          <img src={lead.photo} alt={lead.name} className="h-16 w-16 rounded-full object-cover border border-border" />
          <div>
            <h3 className="font-display text-xl text-foreground">{lead.name}</h3>
            <p className="font-sans text-xs font-light text-muted-foreground">{lead.title}</p>
            <p className="font-sans text-xs font-light gold-text">{lead.company}</p>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 font-sans text-[10px] font-light text-foreground">
            <MapPin className="h-3 w-3" strokeWidth={1} /> {lead.location}
          </span>
          <span className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 font-sans text-[10px] font-light text-foreground">
            <Building2 className="h-3 w-3" strokeWidth={1} /> {lead.interestZone}
          </span>
          {lead.assetVerified && (
            <span className="inline-flex items-center gap-1.5 border border-primary px-3 py-1.5 font-sans text-[10px] font-light gold-text">
              <ShieldCheck className="h-3 w-3" strokeWidth={1} /> Asset Verified
            </span>
          )}
        </div>

        {/* Divider */}
        <div className="border-t divider-gold mb-8" />

        {/* Score */}
        <div className="mb-8">
          <div className="flex items-baseline justify-between mb-6">
            <p className="font-sans text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground">RIT Score</p>
            <div className="text-right">
              <span className="font-display text-3xl gold-text">{scoreLabel}</span>
              <p className="font-sans text-[10px] font-light text-muted-foreground">{lead.ritScore}/100</p>
            </div>
          </div>
          <div className="space-y-3">
            <ScoreBar label="Relevance" value={lead.relevance} />
            <ScoreBar label="Intention" value={lead.intention} />
            <ScoreBar label="Tier" value={lead.tier} />
          </div>
          <div className="mt-4 pt-3 border-t border-border flex justify-between">
            <span className="font-sans text-[10px] font-light text-muted-foreground">Tier</span>
            <span className="font-display text-sm gold-text">{lead.tierLabel}</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="font-sans text-[10px] font-light text-muted-foreground">Patrimonio Est.</span>
            <span className="font-sans text-[10px] font-light text-foreground">{lead.netWorthRange}</span>
          </div>
        </div>

        <div className="border-t divider-gold mb-8" />

        {/* Interests */}
        <div className="mb-8">
          <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Intereses Principales
          </p>
          <ul className="space-y-1.5">
            {lead.interests.map((interest, idx) => (
              <li key={idx} className="flex items-start gap-2 font-sans text-[11px] font-light text-foreground">
                <span className="mt-1.5 h-1 w-1 bg-primary flex-shrink-0" />
                {interest}
              </li>
            ))}
          </ul>
        </div>

        {/* Wealth Signals */}
        <div className="mb-8">
          <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Señales de Patrimonio
          </p>
          <div className="flex flex-wrap gap-1.5">
            {lead.wealthSignals.map((signal, idx) => (
              <span key={idx} className="inline-flex border border-border px-2.5 py-1 font-sans text-[10px] font-light text-foreground">
                {signal}
              </span>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-8">
          <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Educación
          </p>
          <p className="font-sans text-[11px] font-light text-foreground leading-relaxed">{lead.education}</p>
        </div>

        {/* News */}
        <div className="mb-8">
          <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Noticias Recientes
          </p>
          <ul className="space-y-1.5">
            {lead.recentNews.map((news, idx) => (
              <li key={idx} className="font-sans text-[10px] font-light text-muted-foreground leading-relaxed">
                — {news}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t divider-gold mb-8" />

        {/* AI Summary */}
        <div>
          <p className="font-sans text-[9px] font-light uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Reasoning
          </p>
          <p className="font-sans text-[11px] font-light text-muted-foreground leading-relaxed italic">
            {lead.aiSummary}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
