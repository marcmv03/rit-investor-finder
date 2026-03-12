import { useState, useEffect } from "react";
import { Users, Zap, Clock, TrendingUp } from "lucide-react";
import { getSavedLeads, getSavedSearches, type Lead } from "@/data/leads";

const DashboardView = () => {
  const [crmLeads, setCrmLeads] = useState<Lead[]>([]);
  const [totalFound, setTotalFound] = useState(0);
  const [totalSearches, setTotalSearches] = useState(0);

  useEffect(() => {
    const leads = getSavedLeads();
    const searches = getSavedSearches();
    setCrmLeads(leads);
    setTotalSearches(searches.length);
    const allLeadIds = new Set<string>();
    searches.forEach((s) => s.leads.forEach((l) => allLeadIds.add(l.id)));
    setTotalFound(allLeadIds.size || leads.length);
  }, []);

  const enrichedCount = crmLeads.length;
  const hoursSaved = (totalFound * 0.5).toFixed(1);
  const highQuality = crmLeads.filter((l) => l.ritScore >= 90).length;

  const kpis = [
    { icon: Users, label: "HNWIs Encontrados", value: String(totalFound) },
    { icon: TrendingUp, label: "Búsquedas Totales", value: String(totalSearches) },
    { icon: Clock, label: "Horas Ahorradas", value: hoursSaved, sub: "Leads × 0.5" },
    { icon: Zap, label: "Leads Premium (>90)", value: String(highQuality) },
  ];

  // Tier distribution
  const tierCounts = { "Ultra High": 0, High: 0, Medium: 0 };
  crmLeads.forEach((l) => { tierCounts[l.tierLabel] = (tierCounts[l.tierLabel] || 0) + 1; });
  const totalTier = crmLeads.length || 1;

  return (
    <div className="space-y-12 animate-fade-in">
      <div>
        <h2 className="font-display text-xl text-foreground">Dashboard</h2>
        <p className="font-sans text-xs font-light text-muted-foreground mt-1">
          Métricas de rendimiento y actividad
        </p>
      </div>

      {/* KPI Grid — 4 squared widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div
              key={i}
              className={`p-8 border border-border animate-fade-in ${i > 0 ? "-ml-[1px]" : ""}`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <Icon className="h-4 w-4 text-muted-foreground mb-6" strokeWidth={1} />
              <p className="font-display text-3xl text-foreground mb-1">{kpi.value}</p>
              <p className="font-sans text-[10px] font-light uppercase tracking-[0.15em] text-muted-foreground">
                {kpi.label}
              </p>
              {kpi.sub && (
                <p className="font-sans text-[9px] font-light text-muted-foreground mt-1 italic">{kpi.sub}</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Tier Distribution */}
      {crmLeads.length > 0 && (
        <div className="space-y-6">
          <h3 className="font-display text-base text-foreground">Distribución por Tier</h3>
          <div className="space-y-4">
            {(["Ultra High", "High", "Medium"] as const).map((tier) => {
              const count = tierCounts[tier];
              const pct = ((count / totalTier) * 100).toFixed(0);
              return (
                <div key={tier} className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className={`font-display text-sm ${tier === "Ultra High" ? "gold-text" : "text-foreground"}`}>
                      {tier}
                    </span>
                    <span className="font-sans text-[10px] font-light text-muted-foreground">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-[1px] bg-border">
                    <div
                      className={`h-full transition-all duration-700 ${
                        tier === "Ultra High" ? "bg-primary" : tier === "High" ? "bg-gold-dim" : "bg-muted-foreground"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Top Leads */}
      {crmLeads.length > 0 && (
        <div className="space-y-6">
          <h3 className="font-display text-base text-foreground">Top Leads</h3>
          <div className="border-t border-border">
            {[...crmLeads]
              .sort((a, b) => b.ritScore - a.ritScore)
              .slice(0, 5)
              .map((lead) => (
                <div key={lead.id} className="flex items-center justify-between py-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <img src={lead.photo} alt={lead.name} className="h-8 w-8 rounded-full object-cover border border-border" />
                    <div>
                      <p className="font-display text-xs text-foreground">{lead.name}</p>
                      <p className="font-sans text-[10px] font-light text-muted-foreground">{lead.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-base gold-text">
                      {lead.ritScore >= 90 ? "AAA" : lead.ritScore >= 80 ? "AA" : "A"}
                    </span>
                    <p className="font-sans text-[9px] font-light text-muted-foreground">{lead.ritScore}/100</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardView;
