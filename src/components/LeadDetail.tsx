import { X, MapPin, Building2, ShieldCheck, Sparkles } from "lucide-react";
import type { Lead } from "@/data/leads";
import RitRing from "./RitRing";
import InitialsAvatar from "./InitialsAvatar";

interface LeadDetailProps {
  lead: Lead;
  onClose: () => void;
}

const ScoreBar = ({ label, value }: { label: string; value: number }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
    <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
      <div
        className="h-full rounded-full gold-gradient transition-all duration-1000"
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

const LeadDetail = ({ lead, onClose }: LeadDetailProps) => {
  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md glass-card border-l border-border z-50 overflow-y-auto animate-slide-in-right">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-lg font-semibold gold-text">Perfil del Lead</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-4 mb-6">
          <img
            src={lead.photo}
            alt={lead.name}
            className="h-20 w-20 rounded-full object-cover ring-2 ring-gold-dim/40"
          />
          <div>
            <h3 className="font-display text-xl font-semibold text-foreground">{lead.name}</h3>
            <p className="text-sm text-muted-foreground">{lead.title}</p>
            <p className="text-sm text-gold-dim">{lead.company}</p>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-3 mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs text-secondary-foreground">
            <MapPin className="h-3 w-3" /> {lead.location}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs text-secondary-foreground">
            <Building2 className="h-3 w-3" /> {lead.interestZone}
          </span>
          {lead.assetVerified && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/10 px-3 py-1.5 text-xs font-medium text-gold">
              <ShieldCheck className="h-3 w-3" /> Asset Verified
            </span>
          )}
        </div>

        {/* RIT Score */}
        <div className="glass-card rounded-lg p-5 mb-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-display text-base font-semibold text-foreground">RIT Score</h4>
            <RitRing score={lead.ritScore} size={56} />
          </div>
          <div className="space-y-4">
            <ScoreBar label="Relevance" value={lead.relevance} />
            <ScoreBar label="Intention" value={lead.intention} />
            <ScoreBar label="Tier" value={lead.tier} />
          </div>
          <div className="mt-4 pt-3 border-t border-border flex justify-between text-sm">
            <span className="text-muted-foreground">Tier Classification</span>
            <span className="font-medium text-gold">{lead.tierLabel}</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-muted-foreground">Patrimonio Est.</span>
            <span className="text-foreground">{lead.netWorthRange}</span>
          </div>
        </div>

        {/* AI Summary */}
        <div className="glass-card rounded-lg p-5 border border-border">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-gold" />
            <h4 className="font-display text-base font-semibold text-foreground">Resumen IA</h4>
          </div>
          <p className="text-sm text-secondary-foreground leading-relaxed">{lead.aiSummary}</p>
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
