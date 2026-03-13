import { useState, useEffect } from "react";
import { Search, Check, Loader2 } from "lucide-react";

interface ProcessAnimationProps {
  totalLeads: number;
  onComplete: () => void;
}

const ProcessAnimation = ({ totalLeads, onComplete }: ProcessAnimationProps) => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const duration = 1800;
    const interval = 30;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setProgress(Math.min((step / steps) * 100, 100));
      if (step >= steps) {
        clearInterval(timer);
        setDone(true);
        setTimeout(onComplete, 500);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="w-full max-w-2xl mx-auto py-12 animate-fade-in">
      <div className="text-center mb-10">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold/60 mb-3 font-medium">
          Buscando en base de datos
        </p>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Localizando <span className="gold-text">{totalLeads} perfiles</span>
        </h2>
      </div>

      <div className="rounded-xl border p-5 transition-all duration-500 border-[hsl(var(--gold)/0.3)] bg-card/80 shadow-[0_0_30px_hsl(var(--gold)/0.05)]">
        <div className="flex items-center gap-4">
          <div className={`h-10 w-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
            done ? "gold-gradient" : "bg-[hsl(var(--gold)/0.15)] border border-[hsl(var(--gold)/0.3)]"
          }`}>
            {done ? (
              <Check className="h-4.5 w-4.5 text-primary-foreground" />
            ) : (
              <Loader2 className="h-4.5 w-4.5 text-gold animate-spin" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h3 className={`font-display text-sm font-semibold ${done ? "text-gold" : "text-foreground"}`}>
                Búsqueda de inversores
              </h3>
              {done && (
                <span className="text-[10px] text-gold/80 font-medium animate-fade-in">
                  {totalLeads} perfiles localizados
                </span>
              )}
            </div>
            <p className="text-[11px] text-muted-foreground">
              {done ? "Completado · Enriquece los perfiles para obtener scoring IA" : "Escaneando base de datos de inversores…"}
            </p>
            {!done && (
              <div className="mt-3 h-1 w-full rounded-full bg-secondary/60 overflow-hidden">
                <div
                  className="h-full rounded-full gold-gradient transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessAnimation;
