import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { dbLeadToLead, type Lead, type DbLead } from "@/data/leads";
import { Users, TrendingUp, MapPin, Building2 } from "lucide-react";
import InitialsAvatar from "./InitialsAvatar";

const RecentLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const fetchRecentLeads = async () => {
      setLoading(true);

      // Get total count
      const { count } = await supabase
        .from("leads")
        .select("*", { count: "exact", head: true });
      setTotalCount(count || 0);

      // Get recent 8 leads
      const { data, error } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(8);

      if (!error && data) {
        setLeads((data as DbLead[]).map(dbLeadToLead));
      }
      setLoading(false);
    };

    fetchRecentLeads();

    // Realtime for new leads
    const channel = supabase
      .channel("recent-leads")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "leads" },
        (payload) => {
          const newLead = dbLeadToLead(payload.new as DbLead);
          setLeads((prev) => [newLead, ...prev].slice(0, 8));
          setTotalCount((prev) => prev + 1);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (loading) {
    return (
      <div className="mt-12 animate-fade-in">
        <div className="flex gap-1.5 items-center justify-center py-8">
          {[0, 150, 300].map((d) => (
            <span key={d} className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: `${d}ms` }} />
          ))}
        </div>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="mt-14 animate-fade-in">
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Users className="h-6 w-6 text-gold/60" />
          </div>
          <p className="font-display text-sm font-semibold text-foreground mb-1">Base de datos vacía</p>
          <p className="text-[11px] text-muted-foreground max-w-xs">
            Realiza una búsqueda con el agente y los perfiles aparecerán aquí automáticamente.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-14 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-[hsl(var(--gold)/0.1)] border border-[hsl(var(--gold)/0.2)] flex items-center justify-center">
            <Users className="h-3.5 w-3.5 text-gold" />
          </div>
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground">
              Base de datos <span className="gold-text">activa</span>
            </h3>
            <p className="text-[11px] text-muted-foreground">
              {totalCount} perfil{totalCount !== 1 ? "es" : ""} en tu base de datos
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <TrendingUp className="h-3 w-3 text-gold/60" />
          Últimos añadidos
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {leads.map((lead, i) => (
          <div
            key={lead.id}
            className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-4 hover:border-[hsl(var(--gold)/0.25)] transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <InitialsAvatar name={lead.name} size="sm" className="ring-1 ring-border" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-xs font-semibold text-foreground truncate">{lead.name}</p>
                <p className="text-[10px] text-muted-foreground truncate">{lead.title}</p>
              </div>
            </div>
            <div className="space-y-1.5">
              {lead.company && (
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-2.5 w-2.5 text-muted-foreground flex-shrink-0" />
                  <span className="text-[10px] text-secondary-foreground truncate">{lead.company}</span>
                </div>
              )}
              {lead.location && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-2.5 w-2.5 text-muted-foreground flex-shrink-0" />
                  <span className="text-[10px] text-muted-foreground truncate">{lead.location}</span>
                </div>
              )}
            </div>
            {lead.netWorthScore > 0 && (
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground">Score</span>
                <span className={`text-[11px] font-bold ${
                  lead.netWorthScore >= 80 ? "text-gold" : "text-secondary-foreground"
                }`}>
                  {lead.netWorthScore}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentLeads;
