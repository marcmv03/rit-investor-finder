import { Clock, ShieldCheck } from "lucide-react";
import type { Lead } from "@/data/leads";
import RitRing from "./RitRing";
import InitialsAvatar from "./InitialsAvatar";

interface LeadCardProps {
  lead: Lead;
  onClick: (lead: Lead) => void;
  index: number;
}

const LeadCard = ({ lead, onClick, index }: LeadCardProps) => {
  return (
    <button
      onClick={() => onClick(lead)}
      className="glass-card rounded-lg p-5 text-left transition-all duration-300 hover:gold-ring-shadow hover:border-gold-dim/40 group w-full animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start gap-4">
        <img
          src={lead.photo}
          alt={lead.name}
          className="h-14 w-14 rounded-full object-cover ring-2 ring-border group-hover:ring-gold-dim/50 transition-all"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-base font-semibold text-foreground truncate">
            {lead.name}
          </h3>
          <p className="text-sm text-muted-foreground truncate">{lead.title}</p>
          <p className="text-xs text-gold-dim mt-0.5">{lead.company}</p>
        </div>
        <RitRing score={lead.ritScore} size={60} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{lead.interestZone}</span>
        {lead.assetVerified && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/10 px-2.5 py-1 text-xs font-medium text-gold">
            <ShieldCheck className="h-3 w-3" />
            Asset Verified
          </span>
        )}
        {!lead.assetVerified && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            Pendiente
          </span>
        )}
      </div>
    </button>
  );
};

export default LeadCard;
