import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { GlassCard } from './GlassCard';

const stages = [
  { id: 'ingestion', name: 'Data Ingestion', status: 'success', description: 'Reference dataset loaded', time: '0.8s' },
  { id: 'validation', name: 'Validation', status: 'success', description: 'Schema & null checks passed', time: '0.3s' },
  { id: 'training', name: 'Model Training', status: 'success', description: 'RandomForest · 150 trees', time: '12.4s' },
  { id: 'evaluation', name: 'Evaluation', status: 'running', description: 'Cross-validation in progress', time: '...' },
  { id: 'deployment', name: 'Deployment', status: 'pending', description: 'Awaiting evaluation', time: '—' },
];

const statusConfig = {
  success: {
    bg: 'bg-[var(--status-success)]/15',
    text: 'text-[var(--status-success)]',
    border: 'border-[var(--status-success)]/30',
    icon: (cls: string) => <CheckCircle2 className={`w-5 h-5 ${cls}`} />,
    label: 'Done',
    labelCls: 'text-[var(--status-success)] bg-[var(--status-success)]/10',
  },
  running: {
    bg: 'bg-[var(--ai-blue)]/15',
    text: 'text-[var(--ai-blue)]',
    border: 'border-[var(--ai-blue)]/30',
    icon: (cls: string) => <Loader2 className={`w-5 h-5 ${cls} animate-spin`} />,
    label: 'Running',
    labelCls: 'text-[var(--ai-blue)] bg-[var(--ai-blue)]/10',
  },
  failed: {
    bg: 'bg-[var(--status-error)]/15',
    text: 'text-[var(--status-error)]',
    border: 'border-[var(--status-error)]/30',
    icon: (cls: string) => <AlertCircle className={`w-5 h-5 ${cls}`} />,
    label: 'Failed',
    labelCls: 'text-[var(--status-error)] bg-[var(--status-error)]/10',
  },
  pending: {
    bg: 'bg-muted/50',
    text: 'text-muted-foreground',
    border: 'border-border',
    icon: (cls: string) => <Circle className={`w-5 h-5 ${cls}`} />,
    label: 'Pending',
    labelCls: 'text-muted-foreground bg-muted',
  },
};

export function PipelineFlow() {
  const [progress, setProgress] = useState(0);

  // Animate the progress bar for the running stage
  useEffect(() => {
    const t = setInterval(() => {
      setProgress(p => p >= 100 ? 0 : p + 0.5);
    }, 50);
    return () => clearInterval(t);
  }, []);

  const completedCount = stages.filter(s => s.status === 'success').length;
  const totalCount = stages.length;

  return (
    <GlassCard 
      title="CI/CD Pipeline Status"
      action={
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{completedCount}/{totalCount} stages</span>
          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[var(--ai-blue)] to-[var(--status-success)] rounded-full transition-all duration-500"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>
      }
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 py-2">
        {stages.map((stage, index) => {
          const cfg = statusConfig[stage.status as keyof typeof statusConfig];
          return (
            <React.Fragment key={stage.id}>
              <div className={`flex flex-col items-center text-center flex-1 max-w-[160px] group`}>
                {/* Icon circle */}
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center mb-3 
                  border transition-all duration-500
                  ${cfg.bg} ${cfg.border}
                  group-hover:scale-110
                `}>
                  {cfg.icon(cfg.text)}
                </div>

                {/* Stage info */}
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mb-1.5 ${cfg.labelCls}`}>
                  {cfg.label}
                </span>
                <h4 className="font-semibold text-xs mb-1">{stage.name}</h4>
                <p className="text-[10px] text-muted-foreground leading-tight px-1">{stage.description}</p>

                {/* Running progress bar */}
                {stage.status === 'running' && (
                  <div className="w-full h-1 bg-muted rounded-full overflow-hidden mt-2">
                    <div 
                      className="h-full bg-[var(--ai-blue)] rounded-full transition-none"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}

                {/* Duration */}
                <p className="text-[10px] text-muted-foreground/60 mt-1 font-mono">{stage.time}</p>
              </div>

              {/* Connector Arrow */}
              {index < stages.length - 1 && (
                <div className="hidden md:flex flex-col items-center gap-1">
                  <ArrowRight className={`w-4 h-4 ${
                    stage.status === 'success' ? 'text-[var(--status-success)]' : 'text-muted-foreground/30'
                  }`} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </GlassCard>
  );
}
