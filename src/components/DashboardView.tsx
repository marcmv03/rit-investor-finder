import { useState, useEffect } from "react";
import { Users, Zap, Crown, Clock, TrendingUp } from "lucide-react";
import { getSavedLeads, getSavedSearches, type Lead } from "@/data/leads";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  AreaChart,
  Area,
  CartesianGrid,
} from "recharts";

const GOLD = "hsl(38, 55%, 58%)";
const GOLD_DIM = "hsl(38, 40%, 45%)";
const GOLD_LIGHT = "hsl(38, 60%, 72%)";
const MUTED = "hsl(30, 10%, 60%)";
const PIE_COLORS = [GOLD, GOLD_DIM, GOLD_LIGHT, MUTED, "hsl(30, 15%, 75%)"];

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
  const hoursAaved = (totalFound * 0.5).toFixed(1);
  const highQuality = crmLeads.filter((l) => l.ritScore >= 90).length;

  // Sector distribution for pie chart
  const sectorCounts: Record<string, number> = {};
  crmLeads.forEach((l) => {
    sectorCounts[l.sector] = (sectorCounts[l.sector] || 0) + 1;
  });
  const sectorData = Object.entries(sectorCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value }));

  // Tier distribution for bar chart
  const tierData = [
    { name: "Ultra High", count: crmLeads.filter((l) => l.tierLabel === "Ultra High").length },
    { name: "High", count: crmLeads.filter((l) => l.tierLabel === "High").length },
    { name: "Medium", count: crmLeads.filter((l) => l.tierLabel === "Medium").length },
  ];

  // Score distribution for radar
  const avgR = crmLeads.length ? Math.round(crmLeads.reduce((s, l) => s + l.relevance, 0) / crmLeads.length) : 0;
  const avgI = crmLeads.length ? Math.round(crmLeads.reduce((s, l) => s + l.intention, 0) / crmLeads.length) : 0;
  const avgT = crmLeads.length ? Math.round(crmLeads.reduce((s, l) => s + l.tier, 0) / crmLeads.length) : 0;
  const radarData = [
    { metric: "Relevance", value: avgR },
    { metric: "Intention", value: avgI },
    { metric: "Tier", value: avgT },
  ];

  // Searches over time (simulated from saved searches)
  const searches = getSavedSearches();
  const timelineData = searches.slice(-8).map((s, i) => ({
    name: `B${i + 1}`,
    leads: s.leads.length,
  }));

  const kpis = [
    { icon: Users, label: "HNWIs Encontrados", value: totalFound, sub: `en ${totalSearches} búsquedas` },
    { icon: Zap, label: "Leads Enriquecidos", value: enrichedCount, sub: "en CRM pipeline" },
    { icon: Clock, label: "Horas Ahorradas", value: hoursAaved, sub: "Total_HNWIs × 0.5h" },
    { icon: TrendingUp, label: "Score > 90", value: highQuality, sub: "leads de alta calidad" },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
      return (
        <div className="rounded-lg border border-border bg-card px-3 py-2 text-xs shadow-lg">
          <p className="font-display font-semibold text-foreground">{label || payload[0].name}</p>
          <p className="text-gold">{payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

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

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sector Pie Chart */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-base font-semibold text-foreground mb-5">
            Distribución por Sector
          </h3>
          {sectorData.length === 0 ? (
            <p className="text-sm text-muted-foreground">Guarda leads en el CRM para ver la distribución.</p>
          ) : (
            <div className="flex items-center gap-6">
              <div className="w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sectorData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={3}
                      dataKey="value"
                      stroke="none"
                    >
                      {sectorData.map((_, idx) => (
                        <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-2">
                {sectorData.map((s, idx) => (
                  <div key={s.name} className="flex items-center gap-2 text-xs">
                    <span
                      className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                    />
                    <span className="text-secondary-foreground flex-1 truncate">{s.name}</span>
                    <span className="text-gold font-medium">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tier Bar Chart */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-base font-semibold text-foreground mb-5">
            Distribución por Tier
          </h3>
          {crmLeads.length === 0 ? (
            <p className="text-sm text-muted-foreground">Guarda leads en el CRM para ver la distribución.</p>
          ) : (
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tierData} barSize={36}>
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: "hsl(30, 10%, 60%)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                   <RechartsTooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {tierData.map((entry, idx) => (
                      <Cell
                        key={idx}
                        fill={idx === 0 ? GOLD : idx === 1 ? GOLD_DIM : MUTED}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Radar Chart - Average Scores */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-base font-semibold text-foreground mb-5">
            Score Promedio RIT
          </h3>
          {crmLeads.length === 0 ? (
            <p className="text-sm text-muted-foreground">Guarda leads para ver el análisis de scoring.</p>
          ) : (
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                  <PolarGrid stroke="hsl(30, 10%, 80%)" strokeWidth={0.5} />
                  <PolarAngleAxis
                    dataKey="metric"
                    tick={{ fontSize: 11, fill: "hsl(30, 10%, 60%)" }}
                  />
                  <Radar
                    dataKey="value"
                    stroke={GOLD}
                    fill={GOLD}
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                   <RechartsTooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Area Chart - Leads per Search */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-base font-semibold text-foreground mb-5">
            Leads por Búsqueda
          </h3>
          {timelineData.length === 0 ? (
            <p className="text-sm text-muted-foreground">Realiza búsquedas para ver la tendencia.</p>
          ) : (
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData}>
                  <defs>
                    <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={GOLD} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={GOLD} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(30, 10%, 88%)" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: "hsl(30, 10%, 60%)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="leads"
                    stroke={GOLD}
                    strokeWidth={2}
                    fill="url(#goldGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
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
