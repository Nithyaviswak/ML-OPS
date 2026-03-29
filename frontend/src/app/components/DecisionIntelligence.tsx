import React from 'react';
import { GlassCard } from './GlassCard';
import { Lightbulb, ShieldCheck, AlertTriangle, TrendingDown, RefreshCcw } from 'lucide-react';

const issues = [
  { id: 1, type: 'accuracy', label: 'Accuracy Drop', value: '-2.1%', severity: 'medium', recommendation: 'Retraining recommended with updated features' },
  { id: 2, type: 'drift', label: 'Data Drift', status: 'Detected', severity: 'high', recommendation: 'Check "user_age" distribution shift' },
  { id: 3, type: 'health', label: 'System Health', status: 'Stable', severity: 'low', recommendation: 'All systems operational' },
];

export function DecisionIntelligence() {
  return (
    <GlassCard title="Decision Intelligence Panel">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {issues.map((issue) => (
          <div key={issue.id} className="p-4 rounded-xl bg-accent/20 border border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{issue.label}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                issue.severity === 'high' ? 'bg-[var(--status-error)]/20 text-[var(--status-error)]' :
                issue.severity === 'medium' ? 'bg-[var(--status-warning)]/20 text-[var(--status-warning)]' :
                'bg-[var(--status-success)]/20 text-[var(--status-success)]'
              }`}>
                {issue.severity}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">{issue.value || issue.status}</span>
              {issue.type === 'accuracy' && <TrendingDown className="w-4 h-4 text-[var(--status-error)]" />}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-[var(--ai-blue)]" />
          Actionable Recommendations
        </h4>
        {issues.filter(i => i.severity !== 'low').map((issue) => (
          <div key={issue.id} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
            {issue.severity === 'high' ? (
              <AlertTriangle className="w-5 h-5 text-[var(--status-error)] shrink-0" />
            ) : (
              <RefreshCcw className="w-5 h-5 text-[var(--status-warning)] shrink-0" />
            )}
            <div>
              <p className="text-sm font-medium">{issue.recommendation}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Based on latest {issue.type} metrics</p>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 opacity-70">
           <ShieldCheck className="w-5 h-5 text-[var(--status-success)] shrink-0" />
           <p className="text-sm">Model serving infrastructure is healthy (99.9% uptime)</p>
        </div>
      </div>
    </GlassCard>
  );
}
