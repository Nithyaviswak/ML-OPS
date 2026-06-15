import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/GlassCard';
import { MetricsChart } from '../components/MetricsChart';
import { getExperiments } from '../services/api';
import { Play, CheckCircle2, XCircle, Clock, Filter, Download, Loader2, RefreshCcw, FlaskConical } from 'lucide-react';

// Rich fallback dataset
const fallbackExperiments = [
  {
    run_id: 'exp-1250-live',
    status: 'RUNNING',
    start_time: '2026-06-15T10:30:00',
    metrics: { accuracy: 0.948, precision: 0.935, recall: 0.941, f1: 0.938 },
    params: { learning_rate: '0.001', batch_size: '32', epochs: '100' },
    tags: { model_type: 'DeepNet-v4' },
    _label: 'Deep Learning Architecture v4',
    _duration: '2h 15m',
  },
  {
    run_id: 'exp-1249-rf',
    status: 'FINISHED',
    start_time: '2026-06-15T08:15:00',
    metrics: { accuracy: 0.963, precision: 0.958, recall: 0.962, f1: 0.960 },
    params: { n_estimators: '200', max_depth: '15', min_samples_split: '5' },
    tags: { model_type: 'RandomForest' },
    _label: 'Random Forest Optimization',
    _duration: '1h 42m',
  },
  {
    run_id: 'exp-1248-xgb',
    status: 'FINISHED',
    start_time: '2026-06-14T16:45:00',
    metrics: { accuracy: 0.957, precision: 0.951, recall: 0.955, f1: 0.953 },
    params: { max_depth: '8', learning_rate: '0.05', n_estimators: '300' },
    tags: { model_type: 'XGBoost' },
    _label: 'XGBoost Hyperparameter Search',
    _duration: '3h 28m',
  },
  {
    run_id: 'exp-1247-ens',
    status: 'FINISHED',
    start_time: '2026-06-14T12:00:00',
    metrics: { accuracy: 0.971, precision: 0.968, recall: 0.970, f1: 0.969 },
    params: { ensemble_size: '5', hidden_layers: '3', dropout: '0.3' },
    tags: { model_type: 'NeuralEnsemble' },
    _label: 'Neural Network Ensemble',
    _duration: '4h 12m',
  },
  {
    run_id: 'exp-1246-fail',
    status: 'FAILED',
    start_time: '2026-06-14T09:30:00',
    metrics: {},
    params: { learning_rate: '0.1', max_depth: '10', subsample: '0.8' },
    tags: { model_type: 'GradientBoosting' },
    _label: 'Gradient Boosting Test',
    _duration: '15m',
  },
];

const comparisonData = [
  { name: 'Accuracy', RF: 0.963, XGBoost: 0.957, NeuralNet: 0.971 },
  { name: 'Precision', RF: 0.958, XGBoost: 0.951, NeuralNet: 0.968 },
  { name: 'Recall', RF: 0.962, XGBoost: 0.955, NeuralNet: 0.970 },
  { name: 'F1 Score', RF: 0.960, XGBoost: 0.953, NeuralNet: 0.969 },
];

function StatusBadge({ status }: { status: string }) {
  const cfg: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
    RUNNING:  { color: 'bg-[var(--status-warning)]/20 text-[var(--status-warning)] border-[var(--status-warning)]/30', icon: <Clock className="w-3 h-3" />, label: 'Running' },
    FINISHED: { color: 'bg-[var(--status-success)]/20 text-[var(--status-success)] border-[var(--status-success)]/30', icon: <CheckCircle2 className="w-3 h-3" />, label: 'Completed' },
    FAILED:   { color: 'bg-[var(--status-error)]/20 text-[var(--status-error)] border-[var(--status-error)]/30', icon: <XCircle className="w-3 h-3" />, label: 'Failed' },
  };
  const s = cfg[status] || cfg['FINISHED'];
  return (
    <span className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-full border uppercase tracking-wide ${s.color}`}>
      {s.icon}
      {s.label}
    </span>
  );
}

export default function Experiments() {
  const [experiments, setExperiments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const loadExperiments = async () => {
    setLoading(true);
    try {
      const data = await getExperiments();
      if (data && data.length > 0) {
        setExperiments(data);
        setSelectedId(data[0].run_id);
        setUsingFallback(false);
      } else {
        throw new Error("Empty response");
      }
    } catch {
      setExperiments(fallbackExperiments as any);
      setSelectedId(fallbackExperiments[0].run_id);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadExperiments(); }, []);

  const filtered = experiments.filter(e => 
    statusFilter === 'all' || e.status === statusFilter
  );

  const selectedExp = experiments.find(e => e.run_id === selectedId);
  const expName = (e: any) => e._label || e.tags?.model_type || e.run_id?.substring(0, 12);
  const expDuration = (e: any) => e._duration || '—';
  const getMetricVal = (e: any, key: string) => {
    const v = e.metrics?.[key];
    return typeof v === 'number' ? v : null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Experiments</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {usingFallback ? (
              <span className="text-[var(--status-warning)] font-medium text-xs">
                ⚠ MLflow offline — showing demo data
              </span>
            ) : (
              <span className="text-[var(--status-success)] font-medium text-xs">
                ✓ Synced with MLflow tracking
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-3">
          {/* Status filter */}
          <select 
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl text-sm bg-accent/50 border border-white/10 focus:outline-none focus:ring-1 focus:ring-[var(--ai-blue)]/50"
          >
            <option value="all">All Status</option>
            <option value="RUNNING">Running</option>
            <option value="FINISHED">Completed</option>
            <option value="FAILED">Failed</option>
          </select>
          <button 
            onClick={loadExperiments}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card hover:scale-105 transition-transform disabled:opacity-50"
          >
            <RefreshCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card hover:scale-105 transition-transform">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] text-white hover:scale-105 transition-transform shadow-lg">
            <Play className="w-4 h-4" />
            New Experiment
          </button>
        </div>
      </div>

      {/* Comparison Chart */}
      <MetricsChart
        title="Top 3 Experiments Comparison"
        data={comparisonData}
        type="bar"
        dataKeys={[
          { key: 'RF', color: 'var(--ai-blue)', name: 'Random Forest' },
          { key: 'XGBoost', color: 'var(--ai-purple)', name: 'XGBoost' },
          { key: 'NeuralNet', color: 'var(--status-success)', name: 'Neural Ensemble' },
        ]}
      />

      {/* Experiments Table */}
      <GlassCard>
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-[var(--ai-blue)]" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <FlaskConical className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No experiments match the current filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Experiment</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Accuracy</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Precision</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Recall</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">F1</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Duration</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((exp) => {
                  const isFailed = exp.status === 'FAILED';
                  return (
                    <tr
                      key={exp.run_id}
                      onClick={() => setSelectedId(exp.run_id)}
                      className={`border-b border-border/50 hover:bg-accent/30 cursor-pointer transition-colors ${
                        selectedId === exp.run_id ? 'bg-[var(--ai-blue)]/10 border-l-2 border-l-[var(--ai-blue)]' : ''
                      }`}
                    >
                      <td className="py-4 px-4">
                        <p className="font-medium">{expName(exp)}</p>
                        <p className="text-xs text-muted-foreground font-mono">{exp.run_id?.substring(0, 12)}...</p>
                      </td>
                      <td className="py-4 px-4"><StatusBadge status={exp.status} /></td>
                      {['accuracy', 'precision', 'recall', 'f1'].map(m => {
                        const val = getMetricVal(exp, m);
                        return (
                          <td key={m} className="py-4 px-4">
                            {isFailed || val === null ? (
                              <span className="text-muted-foreground text-sm">N/A</span>
                            ) : (
                              <div>
                                <span className="font-semibold text-sm">{(val * 100).toFixed(1)}%</span>
                                <div className="w-12 h-1 bg-muted rounded-full mt-1 overflow-hidden">
                                  <div className="h-full bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] rounded-full" style={{ width: `${val * 100}%` }} />
                                </div>
                              </div>
                            )}
                          </td>
                        );
                      })}
                      <td className="py-4 px-4 text-muted-foreground text-sm">{expDuration(exp)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      {/* Selected Experiment Detail Panel */}
      {selectedExp && (
        <GlassCard title={`Details: ${expName(selectedExp)}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Hyperparameters</h4>
              <div className="space-y-2">
                {Object.entries(selectedExp.params || {}).length > 0 ? (
                  Object.entries(selectedExp.params).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-3 bg-accent/30 rounded-xl border border-white/5">
                      <span className="text-sm text-muted-foreground font-mono">{key}</span>
                      <span className="text-sm font-semibold">{String(value)}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No parameters recorded.</p>
                )}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Performance Metrics</h4>
              <div className="space-y-3">
                {['accuracy', 'precision', 'recall', 'f1'].map((metric) => {
                  const val = getMetricVal(selectedExp, metric);
                  const isFailed = selectedExp.status === 'FAILED';
                  return (
                    <div key={metric} className="p-3 bg-accent/30 rounded-xl border border-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground capitalize font-medium">{metric === 'f1' ? 'F1 Score' : metric.charAt(0).toUpperCase() + metric.slice(1)}</span>
                        <span className="text-sm font-bold">
                          {isFailed || val === null ? 'N/A' : `${(val * 100).toFixed(2)}%`}
                        </span>
                      </div>
                      {!isFailed && val !== null && (
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] rounded-full transition-all duration-700"
                            style={{ width: `${val * 100}%` }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
