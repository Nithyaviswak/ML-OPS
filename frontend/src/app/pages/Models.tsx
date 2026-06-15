import React, { useEffect, useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { getModels } from '../services/api';
import { 
  Plus, 
  ExternalLink, 
  History, 
  MoreVertical,
  Layers,
  GitBranch,
  ArrowRightLeft,
  Loader2,
  RefreshCcw,
  TrendingUp,
  Shield,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';

const fallbackModels = [
  {
    name: 'HeartDiseaseClassifier',
    version: '3',
    current_stage: 'Production',
    run_id: 'abc123def456',
    description: 'Random Forest heart disease classifier with 96.3% accuracy.',
    creation_timestamp: Date.now() - 86400000 * 2,
    last_updated_timestamp: Date.now() - 3600000,
    _accuracy: 0.963,
    _auc: 0.981
  },
  {
    name: 'HeartDiseaseClassifier',
    version: '2',
    current_stage: 'Staging',
    run_id: 'xyz789ghi012',
    description: 'XGBoost model candidate undergoing validation.',
    creation_timestamp: Date.now() - 86400000 * 5,
    last_updated_timestamp: Date.now() - 86400000,
    _accuracy: 0.957,
    _auc: 0.974
  },
];

function StageChip({ stage }: { stage: string }) {
  const styles: Record<string, string> = {
    Production: 'bg-[var(--status-success)]/20 text-[var(--status-success)] border-[var(--status-success)]/30',
    Staging:    'bg-[var(--status-warning)]/20 text-[var(--status-warning)] border-[var(--status-warning)]/30',
    Archived:   'bg-muted text-muted-foreground border-border',
    None:       'bg-[var(--ai-blue)]/20 text-[var(--ai-blue)] border-[var(--ai-blue)]/30',
  };
  const icons: Record<string, React.ReactNode> = {
    Production: <CheckCircle2 className="w-3 h-3" />,
    Staging:    <AlertTriangle className="w-3 h-3" />,
  };
  const style = styles[stage] || styles['None'];
  return (
    <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${style}`}>
      {icons[stage]}
      {stage}
    </span>
  );
}

export default function Models() {
  const [compareMode, setCompareMode] = useState(false);
  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [selectedModels, setSelectedModels] = useState<Set<string>>(new Set());

  const loadModels = async () => {
    setLoading(true);
    try {
      const data = await getModels();
      // Handle new API response structure: { models: [...], total: N }
      const modelList = Array.isArray(data) ? data : (data?.models || []);
      if (modelList.length > 0) {
        setModels(modelList);
        setUsingFallback(false);
      } else {
        throw new Error("No models in registry");
      }
    } catch {
      setModels(fallbackModels);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadModels(); }, []);

  const toggleSelect = (id: string) => {
    if (!compareMode) return;
    setSelectedModels(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (next.size < 2) next.add(id);
      return next;
    });
  };

  const formatTs = (ts: number) => ts ? new Date(ts).toLocaleDateString() : '—';

  return (
    <div className="space-y-6 relative min-h-[500px]">
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/30 backdrop-blur-md rounded-3xl">
          <Loader2 className="w-10 h-10 animate-spin text-[var(--ai-blue)]" />
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Model Registry</h1>
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            {usingFallback ? (
              <span className="text-[var(--status-warning)] text-xs font-medium">⚠ MLflow offline — showing demo registry</span>
            ) : (
              <span className="text-[var(--status-success)] text-xs font-medium">✓ Synced with MLflow Model Registry</span>
            )}
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={loadModels}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card hover:scale-105 transition-transform disabled:opacity-50"
          >
            <RefreshCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button 
            onClick={() => { setCompareMode(!compareMode); setSelectedModels(new Set()); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
              compareMode ? 'bg-[var(--ai-blue)] border-transparent text-white' : 'bg-accent/50 border-white/10 hover:bg-accent'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4" />
            {compareMode ? `Comparing (${selectedModels.size}/2)` : 'Compare'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
            <Plus className="w-4 h-4" />
            Register Model
          </button>
        </div>
      </div>

      {/* Compare Banner */}
      {compareMode && (
        <GlassCard className="border-[var(--ai-blue)]/30 bg-[var(--ai-blue)]/5">
          <div className="flex items-center gap-3 text-[var(--ai-blue)] text-sm">
            <ArrowRightLeft className="w-4 h-4" />
            <span>Select up to <strong>2 models</strong> to compare side-by-side. ({selectedModels.size} selected)</span>
          </div>
        </GlassCard>
      )}

      {/* Model Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((model, idx) => {
          const id = `${model.name}-v${model.version}`;
          const isSelected = selectedModels.has(id);
          const accuracy = model._accuracy || model.accuracy;
          const auc = model._auc;

          return (
            <GlassCard 
              key={idx} 
              hover
              className={`transition-all duration-200 ${compareMode && isSelected ? 'ring-2 ring-[var(--ai-blue)]' : ''}`}
              action={
                <button className="p-2 hover:bg-accent rounded-xl transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              }
            >
              <div 
                className="cursor-pointer"
                onClick={() => toggleSelect(id)}
              >
                {/* Model Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 rounded-2xl bg-[var(--ai-blue)]/10 text-[var(--ai-blue)]">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold">{model.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <GitBranch className="w-3 h-3" />
                        <span>v{model.version}</span>
                      </div>
                      <StageChip stage={model.current_stage || 'None'} />
                    </div>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 bg-accent/30 rounded-xl border border-white/5">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Accuracy</p>
                    <p className="text-xl font-bold">{accuracy ? `${(accuracy * 100).toFixed(1)}%` : 'N/A'}</p>
                    {accuracy && (
                      <div className="mt-2 w-full h-1 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)]" style={{ width: `${accuracy * 100}%` }} />
                      </div>
                    )}
                  </div>
                  <div className="p-3 bg-accent/30 rounded-xl border border-white/5">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">ROC-AUC</p>
                    <p className="text-xl font-bold">{auc ? `${(auc * 100).toFixed(1)}%` : '—'}</p>
                    {auc && (
                      <div className="mt-2 w-full h-1 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[var(--ai-green)] to-[var(--ai-blue)]" style={{ width: `${auc * 100}%` }} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                {model.description && (
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{model.description}</p>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <History className="w-3 h-3" />
                      <span>Updated: {formatTs(model.last_updated_timestamp)}</span>
                    </div>
                    <p className="text-[10px] font-mono text-muted-foreground/60">{model.run_id?.substring(0, 8)}...</p>
                  </div>
                  <button className="text-xs font-semibold text-[var(--ai-blue)] hover:underline flex items-center gap-1 transition-colors">
                    View in MLflow
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </GlassCard>
          );
        })}

        {!loading && models.length === 0 && (
          <div className="col-span-full py-20 text-center text-muted-foreground">
            <Layers className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="font-medium">No models found in the MLflow registry.</p>
            <p className="text-sm mt-1">Run the training script to register your first model.</p>
          </div>
        )}
      </div>

      {/* Compare Side-by-Side */}
      {compareMode && selectedModels.size === 2 && (() => {
        const [idA, idB] = Array.from(selectedModels);
        const modelA = models.find(m => `${m.name}-v${m.version}` === idA);
        const modelB = models.find(m => `${m.name}-v${m.version}` === idB);
        if (!modelA || !modelB) return null;
        const metrics = ['accuracy', '_accuracy', '_auc'];
        return (
          <GlassCard title="Side-by-Side Comparison">
            <div className="grid grid-cols-3 gap-4">
              <div className="font-semibold text-sm text-muted-foreground">Metric</div>
              <div className="font-bold text-sm text-center">{modelA.name} v{modelA.version}</div>
              <div className="font-bold text-sm text-center">{modelB.name} v{modelB.version}</div>
              {['Accuracy', 'ROC-AUC', 'Stage', 'Version'].map((label, i) => {
                const vals = [
                  [modelA._accuracy, modelB._accuracy],
                  [modelA._auc, modelB._auc],
                  [modelA.current_stage, modelB.current_stage],
                  [modelA.version, modelB.version],
                ][i];
                return (
                  <React.Fragment key={label}>
                    <div className="text-sm text-muted-foreground py-2 border-t border-white/5">{label}</div>
                    {vals.map((v, j) => (
                      <div key={j} className={`text-sm font-bold text-center py-2 border-t border-white/5 ${
                        typeof vals[0] === 'number' && typeof vals[1] === 'number' && v === Math.max(vals[0] as number, vals[1] as number)
                          ? 'text-[var(--status-success)]' : ''
                      }`}>
                        {typeof v === 'number' ? `${(v * 100).toFixed(1)}%` : (v || '—')}
                      </div>
                    ))}
                  </React.Fragment>
                );
              })}
            </div>
          </GlassCard>
        );
      })()}
    </div>
  );
}
