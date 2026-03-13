import type { Lead } from "@/data/leads";
import InitialsAvatar from "./InitialsAvatar";
import { ShieldCheck, Clock, Plus, Check } from "lucide-react";
import { saveLead, isLeadSaved } from "@/data/leads";
import { useState } from "react";
import { toast } from "sonner";

interface ScoreTableProps {
  leads: Lead[];
  onSaved?: () => void;
}

const ScoreTable = ({ leads, onSaved }: ScoreTableProps) => {
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set(leads.filter(l => isLeadSaved(l.id)).map(l => l.id)));

  const handleSave = (lead: Lead) => {
    saveLead(lead);
    setSavedIds(prev => new Set(prev).add(lead.id));
    onSaved?.();
    toast.success(`${lead.name} guardado en CRM`);
  };

  return (
    <div className="glass-card rounded-lg border border-border overflow-hidden animate-fade-in">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/40">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Lead</th>
              <th className="text-left px-3 py-3 font-medium text-muted-foreground">Sector</th>
              <th className="text-center px-3 py-3 font-medium text-muted-foreground">RIT</th>
              <th className="text-center px-3 py-3 font-medium text-muted-foreground">R</th>
              <th className="text-center px-3 py-3 font-medium text-muted-foreground">I</th>
              <th className="text-center px-3 py-3 font-medium text-muted-foreground">T</th>
              <th className="text-center px-3 py-3 font-medium text-muted-foreground">Tier</th>
              <th className="text-center px-3 py-3 font-medium text-muted-foreground">Estado</th>
              <th className="text-left px-3 py-3 font-medium text-muted-foreground">Justificación IA</th>
              <th className="text-center px-3 py-3 font-medium text-muted-foreground">Acción</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => (
              <tr
                key={lead.id}
                className="border-b border-border/50 hover:bg-secondary/20 transition-colors animate-fade-in"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <InitialsAvatar name={lead.name} size="sm" className="ring-1 ring-border" />
                    <div className="min-w-0">
                      <p className="font-medium text-foreground truncate text-xs">{lead.name}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{lead.company}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span className="inline-flex items-center rounded-full bg-secondary/60 border border-border px-2 py-0.5 text-[10px] text-secondary-foreground">
                    {lead.sector}
                  </span>
                </td>
                <td className="px-3 py-3 text-center">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full gold-gradient text-xs font-bold text-primary-foreground">
                    {lead.ritScore}
                  </span>
                </td>
                <td className="px-3 py-3 text-center">
                  <ScoreCell value={lead.relevance} />
                </td>
                <td className="px-3 py-3 text-center">
                  <ScoreCell value={lead.intention} />
                </td>
                <td className="px-3 py-3 text-center">
                  <ScoreCell value={lead.tier} />
                </td>
                <td className="px-3 py-3 text-center">
                  <span className={`text-xs font-medium ${lead.tierLabel === "Ultra High" ? "text-gold" : lead.tierLabel === "High" ? "text-secondary-foreground" : "text-muted-foreground"}`}>
                    {lead.tierLabel}
                  </span>
                </td>
                <td className="px-3 py-3 text-center">
                  {lead.assetVerified ? (
                    <span className="inline-flex items-center gap-1 text-[10px] text-gold">
                      <ShieldCheck className="h-3 w-3" /> Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock className="h-3 w-3" /> Pendiente
                    </span>
                  )}
                </td>
                <td className="px-3 py-3 max-w-[200px]">
                  <p className="text-[10px] text-secondary-foreground leading-relaxed line-clamp-2">{lead.aiSummary}</p>
                </td>
                <td className="px-3 py-3 text-center">
                  {savedIds.has(lead.id) ? (
                    <span className="inline-flex items-center gap-1 text-[10px] text-gold">
                      <Check className="h-3 w-3" /> Guardado
                    </span>
                  ) : (
                    <button
                      onClick={() => handleSave(lead)}
                      className="inline-flex items-center gap-1 rounded-md bg-gold/10 border border-gold/20 px-2 py-1 text-[10px] font-medium text-gold hover:bg-gold/20 transition-colors"
                    >
                      <Plus className="h-3 w-3" /> Guardar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ScoreCell = ({ value }: { value: number }) => {
  const color = value >= 90 ? "text-gold" : value >= 80 ? "text-gold-dim" : "text-muted-foreground";
  return <span className={`text-xs font-medium ${color}`}>{value}</span>;
};

export default ScoreTable;
