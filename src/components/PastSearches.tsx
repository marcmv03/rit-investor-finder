import { useState, useEffect, useCallback } from "react";
import { Clock, Search, ChevronDown, ChevronUp, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { dbLeadToLead, type Lead, type DbLead } from "@/data/leads";
import ProspectTable from "./ProspectTable";
import { Badge } from "./ui/badge";

interface DbSearch {
  id: string;
  query: string;
  created_at: string | null;
}

const PastSearches = () => {
  const [searches, setSearches] = useState<DbSearch[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [expandedLeads, setExpandedLeads] = useState<Lead[]>([]);
  const [leadCounts, setLeadCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  const fetchLeadCounts = useCallback(async () => {
    const { data } = await supabase.from("leads").select("search_id");
    if (data) {
      const counts: Record<string, number> = {};
      for (const row of data) {
        if (row.search_id) {
          counts[row.search_id] = (counts[row.search_id] || 0) + 1;
        }
      }
      setLeadCounts(counts);
    }
  }, []);

  const fetchSearches = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("searches")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) {
      console.error("Error fetching searches:", error);
    }
    setSearches((data as DbSearch[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchSearches();
    fetchLeadCounts();
  }, [fetchLeadCounts]);

  // Realtime subscription for new searches
  useEffect(() => {
    const channel = supabase
      .channel("searches-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "searches" },
        () => {
          fetchSearches();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Realtime subscription for new leads
  useEffect(() => {
    const channel = supabase
      .channel("leads-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "leads" },
        (payload) => {
          const newLead = payload.new as DbLead;
          if (newLead.search_id) {
            // Update count
            setLeadCounts((prev) => ({
              ...prev,
              [newLead.search_id!]: (prev[newLead.search_id!] || 0) + 1,
            }));
            // If this search is expanded, add lead to expanded list
            if (newLead.search_id === expandedId) {
              setExpandedLeads((prev) => [...prev, dbLeadToLead(newLead)]);
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [expandedId]);

  const handleExpand = async (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(id);
    const { data } = await supabase
      .from("leads")
      .select("*")
      .eq("search_id", id);
    setExpandedLeads(data ? (data as DbLead[]).map(dbLeadToLead) : []);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 animate-fade-in">
        <div className="flex gap-1.5 items-center">
          {[0, 150, 300].map((d) => (
            <span key={d} className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: `${d}ms` }} />
          ))}
        </div>
      </div>
    );
  }

  if (searches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
        <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
          <Clock className="h-7 w-7 text-gold-dim" />
        </div>
        <p className="text-foreground font-display text-lg mb-2">Sin búsquedas anteriores</p>
        <p className="text-muted-foreground text-sm max-w-sm">
          Realiza una búsqueda en la sección de Prospección IA y aparecerá aquí automáticamente.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Búsquedas <span className="gold-text">Pasadas</span>
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Historial de {searches.length} búsqueda{searches.length !== 1 ? "s" : ""} realizadas
        </p>
      </div>

      {searches.map((search) => {
        const isExpanded = expandedId === search.id;
        const count = leadCounts[search.id] || 0;

        return (
          <div
            key={search.id}
            className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300"
          >
            <button
              onClick={() => handleExpand(search.id)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-secondary/10 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-[hsl(var(--gold)/0.08)] border border-[hsl(var(--gold)/0.15)] flex items-center justify-center">
                  <Search className="h-4 w-4 text-gold" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-foreground">
                    {search.query}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {search.created_at
                      ? new Date(search.created_at).toLocaleDateString("es-ES", {
                          day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
                        })
                      : "Fecha no disponible"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {count > 0 && (
                  <Badge variant="secondary" className="gap-1 text-[11px] bg-[hsl(var(--gold)/0.1)] text-gold border-[hsl(var(--gold)/0.2)]">
                    <Users className="h-3 w-3" />
                    {count} perfil{count !== 1 ? "es" : ""}
                  </Badge>
                )}
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            </button>

            {isExpanded && (
              <div className="border-t border-border/40 animate-fade-in p-5 bg-card/30">
                {expandedLeads.length > 0 ? (
                  <ProspectTable leads={expandedLeads} />
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">Sin resultados para esta búsqueda</p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default PastSearches;
