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
  { icon: Search, label: "Búsqueda", description: "Escaneando base de datos de inversores…", detail: "perfiles localizados" },
  { icon: Zap, label: "Enriquecimiento", description: "Analizando señales de patrimonio, educación y noticias…", detail: "perfiles enriquecidos" },
  { icon: BarChart3, label: "Scoring RIT", description: "Calculando Relevance, Intention & Tier…", detail: "scoring completado" },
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

        const duration = 1200 + Math.random() * 400;
        const interval = 30;
        const steps = duration / interval;
        let step = 0;

        await new Promise<void>((resolve) => {
          const timer = setInterval(() => {
            step++;
            setProgress(Math.min((step / steps) * 100, 100));
            if (step >= steps) { clearInterval(timer); resolve(); }
          }, interval);
        });

        setStatuses((prev) => prev.map((s, idx) => (idx === i ? "done" : s)));
      }
      setTimeout(onComplete, 600);
    };
    runSteps();
  }, [onComplete, totalLeads]);

  return (
    <div className="w-full max-w-xl mx-auto py-16 animate-fade-in">
      <div className="text-center mb-12">
        <p className="font-sans text-[10px] font-light uppercase tracking-[0.4em] text-muted-foreground mb-4">
          Procesando búsqueda
        </p>
        <h2 className="font-display text-2xl font-normal text-foreground">
          Analizando {totalLeads} perfiles
        </h2>
      </div>

      <div className="space-y-0">
        {STEPS.map((step, i) => {
          const status = statuses[i];
          const Icon = step.icon;
          const isActive = currentStep === i;

          return (
            <div
              key={i}
              className={`border-b border-border p-5 transition-all duration-500 ${
                status === "pending" ? "opacity-30" : "opacity-100"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 flex items-center justify-center">
                  {status === "done" ? (
                    <Check className="h-4 w-4 text-primary" strokeWidth={1.5} />
                  ) : status === "running" ? (
                    <Loader2 className="h-4 w-4 text-primary animate-spin" strokeWidth={1.5} />
                  ) : (
                    <Icon className="h-4 w-4 text-muted-foreground" strokeWidth={1} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`font-display text-sm ${
                      status === "done" ? "text-primary" : status === "running" ? "text-foreground" : "text-muted-foreground"
                    }`}>
                      {step.label}
                    </h3>
                    {status === "done" && (
                      <span className="font-sans text-[10px] font-light text-primary animate-fade-in">
                        {totalLeads} {step.detail}
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-[11px] font-light text-muted-foreground">
                    {status === "done" ? "Completado" : step.description}
                  </p>

                  {isActive && status === "running" && (
                    <div className="mt-3 h-[1px] w-full bg-border overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-75"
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
