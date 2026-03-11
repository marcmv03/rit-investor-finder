import { leads } from "@/data/leads";
import { ShieldCheck, Clock } from "lucide-react";

const ScoreTable = () => {
  return (
    <div className="glass-card rounded-lg border border-border overflow-hidden animate-fade-in">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/40">
              <th className="text-left px-5 py-3 font-medium text-muted-foreground">Lead</th>
              <th className="text-center px-4 py-3 font-medium text-muted-foreground">RIT</th>
              <th className="text-center px-4 py-3 font-medium text-muted-foreground">R</th>
              <th className="text-center px-4 py-3 font-medium text-muted-foreground">I</th>
              <th className="text-center px-4 py-3 font-medium text-muted-foreground">T</th>
              <th className="text-center px-4 py-3 font-medium text-muted-foreground">Tier</th>
              <th className="text-center px-4 py-3 font-medium text-muted-foreground">Estado</th>
              <th className="text-left px-5 py-3 font-medium text-muted-foreground">Justificación</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => (
              <tr
                key={lead.id}
                className="border-b border-border/50 hover:bg-secondary/20 transition-colors animate-fade-in"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Lead */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={lead.photo} alt={lead.name} className="h-9 w-9 rounded-full object-cover ring-1 ring-border" />
                    <div className="min-w-0">
                      <p className="font-medium text-foreground truncate">{lead.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{lead.company}</p>
                    </div>
                  </div>
                </td>

                {/* RIT Score */}
                <td className="px-4 py-4 text-center">
                  <span className="inline-flex items-center justify-center h-9 w-9 rounded-full gold-gradient text-xs font-bold text-primary-foreground">
                    {lead.ritScore}
                  </span>
                </td>

                {/* R / I / T */}
                <td className="px-4 py-4 text-center">
                  <ScoreCell value={lead.relevance} />
                </td>
                <td className="px-4 py-4 text-center">
                  <ScoreCell value={lead.intention} />
                </td>
                <td className="px-4 py-4 text-center">
                  <ScoreCell value={lead.tier} />
                </td>

                {/* Tier label */}
                <td className="px-4 py-4 text-center">
                  <span className={`text-xs font-medium ${lead.tierLabel === "Ultra High" ? "text-gold" : "text-secondary-foreground"}`}>
                    {lead.tierLabel}
                  </span>
                </td>

                {/* Verified */}
                <td className="px-4 py-4 text-center">
                  {lead.assetVerified ? (
                    <span className="inline-flex items-center gap-1 text-xs text-gold">
                      <ShieldCheck className="h-3.5 w-3.5" /> Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" /> Pendiente
                    </span>
                  )}
                </td>

                {/* Justification */}
                <td className="px-5 py-4 max-w-xs">
                  <p className="text-xs text-secondary-foreground leading-relaxed line-clamp-3">
                    {lead.aiSummary}
                  </p>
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
  return <span className={`text-sm font-medium ${color}`}>{value}</span>;
};

export default ScoreTable;
