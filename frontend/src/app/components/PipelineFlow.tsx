import React from 'react';
import { CheckCircle2, Circle, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { GlassCard } from './GlassCard';

const stages = [
  { id: 'ingestion', name: 'Data Ingestion', status: 'success', description: 'Raw data loaded from S3' },
  { id: 'training', name: 'Model Training', status: 'success', description: 'XGBoost v1.2.0 training complete' },
  { id: 'validation', name: 'Validation', status: 'running', description: 'Cross-validation in progress' },
  { id: 'deployment', name: 'Deployment', status: 'pending', description: 'Waiting for validation' },
];

export function PipelineFlow() {
  return (
    <GlassCard title="Pipeline Status Tracking">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-4">
        {stages.map((stage, index) => (
          <React.Fragment key={stage.id}>
            <div className="flex flex-col items-center text-center flex-1 max-w-[200px]">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all duration-500 ${
                stage.status === 'success' ? 'bg-[var(--status-success)]/20 text-[var(--status-success)]' :
                stage.status === 'running' ? 'bg-[var(--ai-blue)]/20 text-[var(--ai-blue)] animate-pulse' :
                stage.status === 'failed' ? 'bg-[var(--status-error)]/20 text-[var(--status-error)]' :
                'bg-muted text-muted-foreground'
              }`}>
                {stage.status === 'success' && <CheckCircle2 className="w-6 h-6" />}
                {stage.status === 'running' && <Loader2 className="w-6 h-6 animate-spin" />}
                {stage.status === 'failed' && <AlertCircle className="w-6 h-6" />}
                {stage.status === 'pending' && <Circle className="w-6 h-6" />}
              </div>
              <h4 className="font-semibold text-sm mb-1">{stage.name}</h4>
              <p className="text-xs text-muted-foreground leading-tight px-2">{stage.description}</p>
            </div>
            {index < stages.length - 1 && (
              <div className="hidden md:block">
                <ArrowRight className="w-5 h-5 text-muted-foreground/50" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </GlassCard>
  );
}
