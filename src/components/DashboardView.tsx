import { useState, useEffect, useMemo } from "react";
import { Users, Zap, Crown, Clock, TrendingUp, Target, Globe } from "lucide-react";
import InitialsAvatar from "./InitialsAvatar";
import { getSavedLeads, getSavedSearches, searchDatabase, type Lead } from "@/data/leads";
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
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area,
  CartesianGrid,
} from "recharts";

const GOLD = "hsl(38, 55%, 58%)";
const GOLD_DIM = "hsl(38, 40%, 45%)";
const GOLD_LIGHT = "hsl(38, 60%, 72%)";
const MUTED = "hsl(30, 10%, 60%)";
const CREAM = "hsl(30, 15%, 75%)";
const PIE_COLORS = [GOLD, GOLD_DIM, GOLD_LIGHT, MUTED, CREAM, "hsl(38, 30%, 65%)"];

// Demo data for when localStorage is empty
const DEMO_SEARCHES = [
  { name: "CEOs IA Barcelona", leads: 8 },
  { name: "Family Office Madrid (Salamanca/Jerónimos)", leads: 12 },
  { name: "Founders Marbella Golden Mile", leads: 5 },
  { name: "Real Estate Mallorca", leads: 9 },
  { name: "UHNWI Ibiza & Formentera", leads: 7 },
  { name: "UHNWI Mónaco-Madrid", leads: 6 },
];

const DashboardView = () => {
  const [crmLeads, setCrmLeads] = useState<Lead[]>([]);
  const [totalFound, setTotalFound] = useState(0);
  const [totalSearches, setTotalSearches] = useState(0);

  // Use full searchDatabase as fallback demo data
  const allLeads = useMemo(() => searchDatabase, []);

  useEffect(() => {
    const leads = getSavedLeads();
    const searches = getSavedSearches();
    setCrmLeads(leads);
    setTotalSearches(searches.length || DEMO_SEARCHES.length);
    const allLeadIds = new Set<string>();
    searches.forEach((s) => s.leads.forEach((l) => allLeadIds.add(l.id)));
    setTotalFound(allLeadIds.size || allLeads.length);
  }, [allLeads]);

  // Use real leads if available, otherwise demo from full database
  const displayLeads = crmLeads.length > 0 ? crmLeads : allLeads;
  const enrichedCount = crmLeads.length || allLeads.length;
  const hoursSaved = (totalFound * 0.5).toFixed(1);
  const highQuality = displayLeads.filter((l) => l.ritScore >= 90).length;

  // ── Sector distribution (donut) ──
  const sectorCounts: Record<string, number> = {};
  displayLeads.forEach((l) => {
    sectorCounts[l.sector] = (sectorCounts[l.sector] || 0) + 1;
  });
  const sectorData = Object.entries(sectorCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value }));
  const totalSectorLeads = sectorData.reduce((s, d) => s + d.value, 0);

  // ── Bar chart: Profiles found per search ──
  const searches = getSavedSearches();
  const barData = searches.length > 0
    ? searches.slice(-8).map((s, i) => ({ name: `Búsqueda ${i + 1}`, perfiles: s.leads.length }))
    : DEMO_SEARCHES.map((s) => ({ name: s.name, perfiles: s.leads }));

  // ── Location distribution ──
  const locationCounts: Record<string, number> = {};
  displayLeads.forEach((l) => {
    const city = l.location.split(",")[0].trim();
    locationCounts[city] = (locationCounts[city] || 0) + 1;
  });
  const locationData = Object.entries(locationCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, value]) => ({ name, value }));

  // ── Tier distribution ──
  const tierData = [
    { name: "Ultra High", count: displayLeads.filter((l) => l.tierLabel === "Ultra High").length },
    { name: "High", count: displayLeads.filter((l) => l.tierLabel === "High").length },
    { name: "Medium", count: displayLeads.filter((l) => l.tierLabel === "Medium").length },
  ];

  // ── Radar: Average RIT scores ──
  const avgR = displayLeads.length ? Math.round(displayLeads.reduce((s, l) => s + l.relevance, 0) / displayLeads.length) : 0;
  const avgI = displayLeads.length ? Math.round(displayLeads.reduce((s, l) => s + l.intention, 0) / displayLeads.length) : 0;
  const avgT = displayLeads.length ? Math.round(displayLeads.reduce((s, l) => s + l.tier, 0) / displayLeads.length) : 0;
  const avgScore = displayLeads.length ? Math.round(displayLeads.reduce((s, l) => s + l.ritScore, 0) / displayLeads.length) : 0;
  const radarData = [
    { metric: "Relevance", value: avgR },
    { metric: "Intention", value: avgI },
    { metric: "Tier", value: avgT },
    { metric: "RIT Score", value: avgScore },
  ];

  // ── Score ranges for histogram ──
  const scoreRanges = [
    { range: "60-69", count: displayLeads.filter((l) => l.ritScore >= 60 && l.ritScore < 70).length },
    { range: "70-79", count: displayLeads.filter((l) => l.ritScore >= 70 && l.ritScore < 80).length },
    { range: "80-89", count: displayLeads.filter((l) => l.ritScore >= 80 && l.ritScore < 90).length },
    { range: "90-100", count: displayLeads.filter((l) => l.ritScore >= 90).length },
  ];

  const kpis = [
    { icon: Users, label: "HNWIs Encontrados", value: totalFound, sub: `en ${totalSearches} búsquedas`, accent: true },
    { icon: Zap, label: "Leads Enriquecidos", value: enrichedCount, sub: "en CRM pipeline", accent: false },
    { icon: Clock, label: "Horas Ahorradas", value: hoursSaved, sub: "Total_HNWIs × 0.5h", accent: false },
    { icon: TrendingUp, label: "Score > 90", value: highQuality, sub: "leads de alta calidad", accent: true },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
      return (
        <div className="rounded-sm border border-border bg-card px-3 py-2 text-xs shadow-lg backdrop-blur-md">
          <p className="font-display font-semibold text-foreground">{label || payload[0].name}</p>
          <p className="text-gold font-mono font-bold text-sm">{payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="py-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-secondary/50 border border-border/80 shadow-lg">
              <span className="font-sans text-3xl font-bold gold-text">B</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground tracking-wide flex items-center gap-3">
              Aureum <span className="text-muted-foreground/40 font-light hidden sm:inline">|</span> <span className="gold-text text-xl tracking-widest hidden sm:inline">BE PREMIUM</span>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Métricas de rendimiento y actividad de prospección HNWI
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 text-[10px] text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          Datos en tiempo real
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div
              key={i}
              className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-5 transition-all duration-300 hover:border-[hsl(var(--gold)/0.25)] hover:shadow-[0_0_40px_hsl(var(--gold)/0.06)] animate-fade-in group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-[hsl(var(--gold)/0.08)] border border-[hsl(var(--gold)/0.12)] flex items-center justify-center group-hover:bg-[hsl(var(--gold)/0.14)] transition-colors">
                  <Icon className="h-4 w-4 text-gold" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                  {kpi.label}
                </span>
              </div>
              <p className={`font-mono text-3xl font-bold ${kpi.accent ? "gold-text" : "text-foreground"}`}>
                {kpi.value}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* ── ROW 1: Bar Chart (perfiles por búsqueda) + Donut (sectores HNWI) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Bar Chart — Perfiles encontrados por búsqueda */}
        <div className="lg:col-span-3 rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Target className="h-4 w-4 text-gold" />
            <h3 className="font-display text-base font-semibold text-foreground">
              Perfiles HNWI Encontrados por Búsqueda
            </h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" barSize={20}>
                <defs>
                  <linearGradient id="barGold" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={GOLD_DIM} />
                    <stop offset="100%" stopColor={GOLD} />
                  </linearGradient>
                </defs>
                <CartesianGrid horizontal={false} stroke="hsl(30, 10%, 90%)" strokeDasharray="3 3" />
                <XAxis
                  type="number"
                  tick={{ fontSize: 10, fill: "hsl(30, 10%, 55%)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={130}
                  tick={{ fontSize: 11, fill: "hsl(30, 10%, 40%)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <RechartsTooltip content={<CustomTooltip />} />
                <Bar dataKey="perfiles" fill="url(#barGold)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart — Sectores HNWI */}
        <div className="lg:col-span-2 rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Globe className="h-4 w-4 text-gold" />
            <h3 className="font-display text-base font-semibold text-foreground">
              Sectores HNWI
            </h3>
          </div>
          <div className="flex flex-col items-center">
            <div className="relative w-52 h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sectorData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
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
              {/* Center label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-display text-2xl font-bold gold-text">{totalSectorLeads}</span>
                <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Total</span>
              </div>
            </div>
            {/* Legend */}
            <div className="mt-4 w-full space-y-1.5">
              {sectorData.map((s, idx) => {
                const pct = totalSectorLeads ? Math.round((s.value / totalSectorLeads) * 100) : 0;
                return (
                  <div key={s.name} className="flex items-center gap-2 text-xs">
                    <span
                      className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                    />
                    <span className="text-secondary-foreground flex-1 truncate">{s.name}</span>
                    <span className="text-muted-foreground">{pct}%</span>
                    <span className="text-gold font-semibold w-5 text-right">{s.value}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── ROW 2: Score Histogram + Radar + Location ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Score Distribution Histogram */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-sm font-semibold text-foreground mb-4">
            Distribución de Scores
          </h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreRanges} barSize={28}>
                <XAxis
                  dataKey="range"
                  tick={{ fontSize: 10, fill: "hsl(30, 10%, 55%)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <RechartsTooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {scoreRanges.map((_, idx) => (
                    <Cell key={idx} fill={idx === 3 ? GOLD : idx === 2 ? GOLD_DIM : MUTED} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-sm font-semibold text-foreground mb-4">
            Score Promedio RIT
          </h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="65%">
                <PolarGrid stroke="hsl(30, 10%, 82%)" strokeWidth={0.5} />
                <PolarAngleAxis
                  dataKey="metric"
                  tick={{ fontSize: 9, fill: "hsl(30, 10%, 55%)" }}
                />
                <Radar
                  dataKey="value"
                  stroke={GOLD}
                  fill={GOLD}
                  fillOpacity={0.18}
                  strokeWidth={2}
                  dot={{ r: 3, fill: GOLD }}
                />
                <RechartsTooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Location breakdown */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-sm font-semibold text-foreground mb-4">
            Top Ubicaciones
          </h3>
          <div className="space-y-3">
            {locationData.map((loc, idx) => {
              const max = locationData[0]?.value || 1;
              const pct = Math.round((loc.value / max) * 100);
              return (
                <div key={loc.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-secondary-foreground font-medium">{loc.name}</span>
                    <span className="text-gold font-semibold">{loc.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary/60 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${pct}%`,
                        background: idx === 0
                          ? `linear-gradient(90deg, ${GOLD_DIM}, ${GOLD})`
                          : idx === 1
                          ? GOLD_DIM
                          : MUTED,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── ROW 3: Tier + Area trend ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tier Distribution */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-sm font-semibold text-foreground mb-5">
            Distribución por Tier
          </h3>
          <div className="space-y-5">
            {tierData.map((t, idx) => {
              const total = displayLeads.length || 1;
              const pct = Math.round((t.count / total) * 100);
              return (
                <div key={t.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      {idx === 0 && <Crown className="h-3.5 w-3.5 text-gold" />}
                      <span className={`font-display text-sm font-semibold ${
                        idx === 0 ? "text-gold" : idx === 1 ? "text-secondary-foreground" : "text-muted-foreground"
                      }`}>
                        {t.name}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {t.count} <span className="text-gold">({pct}%)</span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-secondary/60 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${pct}%`,
                        background: idx === 0
                          ? `linear-gradient(90deg, ${GOLD_DIM}, ${GOLD})`
                          : idx === 1
                          ? GOLD_DIM
                          : MUTED,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Area Chart: Leads trend */}
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-sm font-semibold text-foreground mb-5">
            Tendencia de Leads por Búsqueda
          </h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={barData}>
                <defs>
                  <linearGradient id="areaGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={GOLD} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={GOLD} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(30, 10%, 90%)" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 9, fill: "hsl(30, 10%, 55%)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="perfiles"
                  stroke={GOLD}
                  strokeWidth={2}
                  fill="url(#areaGold)"
                  dot={{ r: 3, fill: GOLD, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── Top Leads Grid ── */}
      {displayLeads.length > 0 && (
        <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
          <h3 className="font-display text-base font-semibold text-foreground mb-5">
            Top Leads por Score RIT
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {[...displayLeads]
              .sort((a, b) => b.ritScore - a.ritScore)
              .slice(0, 6)
              .map((lead, i) => (
                <div
                  key={lead.id}
                  className="flex items-center gap-3 rounded-lg border border-border/40 bg-secondary/10 p-3 animate-fade-in hover:border-[hsl(var(--gold)/0.15)] transition-colors"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <InitialsAvatar name={lead.name} size="md" className="ring-1 ring-border rounded-sm" />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-xs font-semibold text-foreground truncate">
                      {lead.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground truncate">{lead.company}</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="inline-flex items-center justify-center h-9 w-9 rounded-sm gold-gradient text-xs font-mono font-bold text-primary-foreground">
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
