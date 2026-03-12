import { useState, useEffect } from "react";
import { Search, Zap, BarChart3, Check, Loader2 } from "lucide-react";

type StepStatus = "pending" | "running" | "done";

interface Step {
  icon: typeof Search;
  label: string;
  description: string;
  detail: string;
}

const STEPS: Step[] = [
  {
    icon: Search,
    label: "Búsqueda",
    description: "Escaneando base de datos de inversores…",
    detail: "perfiles localizados",
  },
  {
    icon: Zap,
    label: "Enriquecimiento",
    description: "Analizando señales de patrimonio, educación y noticias…",
    detail: "perfiles enriquecidos",
  },
  {
    icon: BarChart3,
    label: "Scoring RIT",
    description: "Calculando Relevance, Intention & Tier…",
    detail: "scoring completado",
  },
];

interface ProcessAnimationProps {
  totalLeads: number;
  onComplete: () => void;
}

const ProcessAnimation = ({ totalLeads, onComplete }: ProcessAnimationProps) => {
  const [statuses, setStatuses] = useState<StepStatus[]>(["pending", "pending", "pending"]);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(-1);

  useEffect(() => {
    const runSteps = async () => {
      for (let i = 0; i < 3; i++) {
        setCurrentStep(i);
        setStatuses((prev) => prev.map((s, idx) => (idx === i ? "running" : s)));
        setProgress(0);

        // Animate progress bar
        const duration = 1200 + Math.random() * 400;
        const interval = 30;
        const steps = duration / interval;
        let step = 0;

        await new Promise<void>((resolve) => {
          const timer = setInterval(() => {
            step++;
            setProgress(Math.min((step / steps) * 100, 100));
            if (step >= steps) {
              clearInterval(timer);
              resolve();
            }
          }, interval);
        });

        setStatuses((prev) => prev.map((s, idx) => (idx === i ? "done" : s)));
      }

      // Small delay before showing results
      setTimeout(onComplete, 600);
    };

    runSteps();
  }, [onComplete, totalLeads]);

  return (
    <div className="w-full max-w-2xl mx-auto py-12 animate-fade-in">
      <div className="text-center mb-10">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold/60 mb-3 font-medium">
          Procesando búsqueda
        </p>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Analizando <span className="gold-text">{totalLeads} perfiles</span>
        </h2>
      </div>

      <div className="space-y-4">
        {STEPS.map((step, i) => {
          const status = statuses[i];
          const Icon = step.icon;
          const isActive = currentStep === i;

          return (
            <div
              key={i}
              className={`rounded-xl border p-5 transition-all duration-500 ${
                status === "done"
                  ? "border-[hsl(var(--gold)/0.25)] bg-[hsl(var(--gold)/0.04)]"
                  : status === "running"
                  ? "border-[hsl(var(--gold)/0.3)] bg-card/80 shadow-[0_0_30px_hsl(var(--gold)/0.05)]"
                  : "border-border/40 bg-card/30 opacity-40"
              }`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div
                  className={`h-10 w-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    status === "done"
                      ? "gold-gradient"
                      : status === "running"
                      ? "bg-[hsl(var(--gold)/0.15)] border border-[hsl(var(--gold)/0.3)]"
                      : "bg-secondary/50"
                  }`}
                >
                  {status === "done" ? (
                    <Check className="h-4.5 w-4.5 text-primary-foreground" />
                  ) : status === "running" ? (
                    <Loader2 className="h-4.5 w-4.5 text-gold animate-spin" />
                  ) : (
                    <Icon className="h-4.5 w-4.5 text-muted-foreground" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3
                      className={`font-display text-sm font-semibold ${
                        status === "done" ? "text-gold" : status === "running" ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {step.label}
                    </h3>
                    {status === "done" && (
                      <span className="text-[10px] text-gold/80 font-medium animate-fade-in">
                        {totalLeads} {step.detail}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {status === "done" ? "Completado" : step.description}
                  </p>

                  {/* Progress bar */}
                  {isActive && status === "running" && (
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
          );
        })}
      </div>
    </div>
  );
};

export default ProcessAnimation;
