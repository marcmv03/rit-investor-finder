import { useState, useEffect } from "react";
import { Users, Zap, Crown, Clock, TrendingUp } from "lucide-react";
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
    // Total unique leads found across all searches
    const allLeadIds = new Set<string>();
    searches.forEach((s) => s.leads.forEach((l) => allLeadIds.add(l.id)));
    setTotalFound(allLeadIds.size || leads.length);
  }, []);

  const enrichedCount = crmLeads.length;
  const hoursAaved = (totalFound * 0.5).toFixed(1);
  const highQuality = crmLeads.filter((l) => l.ritScore >= 90).length;

  // Sector distribution
  const sectorCounts: Record<string, number> = {};
  crmLeads.forEach((l) => {
    sectorCounts[l.sector] = (sectorCounts[l.sector] || 0) + 1;
  });
  const sectors = Object.entries(sectorCounts).sort((a, b) => b[1] - a[1]);

  // Tier distribution
  const tierCounts = { "Ultra High": 0, High: 0, Medium: 0 };
  crmLeads.forEach((l) => {
    tierCounts[l.tierLabel] = (tierCounts[l.tierLabel] || 0) + 1;
  });
  const totalTier = crmLeads.length || 1;

  const kpis = [
    { icon: Users, label: "HNWIs Encontrados", value: totalFound, sub: `en ${totalSearches} búsquedas` },
    { icon: Zap, label: "Leads Enriquecidos", value: enrichedCount, sub: "en CRM pipeline" },
    { icon: Clock, label: "Horas Ahorradas", value: hoursAaved, sub: "Total_HNWIs × 0.5h" },
    { icon: TrendingUp, label: "Score > 90", value: highQuality, sub: "leads de alta calidad" },
  ];

  return (
    <div className="py-6 space-y-8 animate-fade-in">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Dashboard <span className="gold-text">Aureum</span>
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Métricas de rendimiento y actividad de prospección
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div
              key={i}
              className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-5 transition-all duration-300 hover:border-[hsl(var(--gold)/0.2)] hover:shadow-[0_0_30px_hsl(var(--gold)/0.04)] animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-[hsl(var(--gold)/0.08)] border border-[hsl(var(--gold)/0.12)] flex items-center justify-center">
                  <Icon className="h-4 w-4 text-gold" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                  {kpi.label}
                </span>
              </div>
              <p className="font-display text-3xl font-bold gold-text">{kpi.value}</p>
              <p className="text-[10px] text-muted-foreground mt-1">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sector Distribution */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-base font-semibold text-foreground mb-5">
            Distribución por Sector
          </h3>
          {sectors.length === 0 ? (
            <p className="text-sm text-muted-foreground">Guarda leads en el CRM para ver la distribución.</p>
          ) : (
            <div className="space-y-3">
              {sectors.map(([sector, count]) => (
                <div key={sector} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-secondary-foreground">{sector}</span>
                    <span className="text-gold font-medium">{count}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-secondary/60 overflow-hidden">
                    <div
                      className="h-full rounded-full gold-gradient transition-all duration-700"
                      style={{ width: `${(count / crmLeads.length) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tier Distribution */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-base font-semibold text-foreground mb-5">
            Distribución por Tier
          </h3>
          {crmLeads.length === 0 ? (
            <p className="text-sm text-muted-foreground">Guarda leads en el CRM para ver la distribución.</p>
          ) : (
            <div className="space-y-5">
              {(["Ultra High", "High", "Medium"] as const).map((tier) => {
                const count = tierCounts[tier];
                const pct = ((count / totalTier) * 100).toFixed(0);
                return (
                  <div key={tier} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span
                        className={`font-display text-sm font-semibold ${
                          tier === "Ultra High"
                            ? "text-gold"
                            : tier === "High"
                            ? "text-secondary-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {tier}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary/60 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          tier === "Ultra High"
                            ? "gold-gradient"
                            : tier === "High"
                            ? "bg-gold-dim"
                            : "bg-muted-foreground/30"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Top Leads */}
      {crmLeads.length > 0 && (
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-base font-semibold text-foreground mb-5">
            Top Leads por Score RIT
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {[...crmLeads]
              .sort((a, b) => b.ritScore - a.ritScore)
              .slice(0, 6)
              .map((lead, i) => (
                <div
                  key={lead.id}
                  className="flex items-center gap-3 rounded-lg border border-border/40 bg-secondary/10 p-3 animate-fade-in"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <img
                    src={lead.photo}
                    alt={lead.name}
                    className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-xs font-semibold text-foreground truncate">
                      {lead.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground truncate">{lead.company}</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="inline-flex items-center justify-center h-9 w-9 rounded-full gold-gradient text-xs font-bold text-primary-foreground">
                      {lead.ritScore}
                    </span>
                    <span
                      className={`text-[9px] font-medium mt-1 ${
                        lead.tierLabel === "Ultra High" ? "text-gold" : "text-muted-foreground"
                      }`}
                    >
                      {lead.tierLabel}
                    </span>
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
