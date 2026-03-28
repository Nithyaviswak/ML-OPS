import React, { useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { MetricsChart } from '../components/MetricsChart';
import { Play, CheckCircle2, XCircle, Clock, Filter, Download } from 'lucide-react';

const experiments = [
  {
    id: 'exp-1250',
    name: 'Deep Learning Architecture v4',
    status: 'running',
    accuracy: 0.948,
    precision: 0.935,
    recall: 0.941,
    f1: 0.938,
    duration: '2h 15m',
    parameters: { learning_rate: 0.001, batch_size: 32, epochs: 100 },
    created: '2024-03-28 10:30',
  },
  {
    id: 'exp-1249',
    name: 'Random Forest Optimization',
    status: 'completed',
    accuracy: 0.963,
    precision: 0.958,
    recall: 0.962,
    f1: 0.960,
    duration: '1h 42m',
    parameters: { n_estimators: 200, max_depth: 15, min_samples_split: 5 },
    created: '2024-03-28 08:15',
  },
  {
    id: 'exp-1248',
    name: 'XGBoost Hyperparameter Search',
    status: 'completed',
    accuracy: 0.957,
    precision: 0.951,
    recall: 0.955,
    f1: 0.953,
    duration: '3h 28m',
    parameters: { max_depth: 8, learning_rate: 0.05, n_estimators: 300 },
    created: '2024-03-27 16:45',
  },
  {
    id: 'exp-1247',
    name: 'Neural Network Ensemble',
    status: 'completed',
    accuracy: 0.971,
    precision: 0.968,
    recall: 0.970,
    f1: 0.969,
    duration: '4h 12m',
    parameters: { ensemble_size: 5, hidden_layers: 3, dropout: 0.3 },
    created: '2024-03-27 12:00',
  },
  {
    id: 'exp-1246',
    name: 'Gradient Boosting Test',
    status: 'failed',
    accuracy: 0.0,
    precision: 0.0,
    recall: 0.0,
    f1: 0.0,
    duration: '15m',
    parameters: { learning_rate: 0.1, max_depth: 10, subsample: 0.8 },
    created: '2024-03-27 09:30',
  },
  {
    id: 'exp-1245',
    name: 'Feature Engineering v3',
    status: 'completed',
    accuracy: 0.952,
    precision: 0.947,
    recall: 0.949,
    f1: 0.948,
    duration: '2h 05m',
    parameters: { feature_selection: 'mutual_info', n_features: 50 },
    created: '2024-03-26 14:20',
  },
];

const comparisonData = [
  { name: 'Accuracy', 'exp-1249': 0.963, 'exp-1248': 0.957, 'exp-1247': 0.971 },
  { name: 'Precision', 'exp-1249': 0.958, 'exp-1248': 0.951, 'exp-1247': 0.968 },
  { name: 'Recall', 'exp-1249': 0.962, 'exp-1248': 0.955, 'exp-1247': 0.970 },
  { name: 'F1 Score', 'exp-1249': 0.960, 'exp-1248': 0.953, 'exp-1247': 0.969 },
];

export default function Experiments() {
  const [selectedExp, setSelectedExp] = useState<string | null>('exp-1249');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Clock className="w-4 h-4 text-[var(--status-warning)]" />;
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-[var(--status-success)]" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-[var(--status-error)]" />;
      default:
        return <Play className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-[var(--status-warning)]/20 text-[var(--status-warning)]';
      case 'completed':
        return 'bg-[var(--status-success)]/20 text-[var(--status-success)]';
      case 'failed':
        return 'bg-[var(--status-error)]/20 text-[var(--status-error)]';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Experiments</h1>
          <p className="text-muted-foreground">Track and compare your ML experiments</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card hover:scale-105 transition-transform">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card hover:scale-105 transition-transform">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] text-white hover:scale-105 transition-transform">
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
          { key: 'exp-1249', color: 'var(--ai-blue)', name: 'Random Forest' },
          { key: 'exp-1248', color: 'var(--ai-purple)', name: 'XGBoost' },
          { key: 'exp-1247', color: 'var(--status-success)', name: 'Neural Network' },
        ]}
      />

      {/* Experiments Table */}
      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Experiment</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
                <th className="text-left py-3 px-4 font-semibold">Accuracy</th>
                <th className="text-left py-3 px-4 font-semibold">Precision</th>
                <th className="text-left py-3 px-4 font-semibold">Recall</th>
                <th className="text-left py-3 px-4 font-semibold">F1 Score</th>
                <th className="text-left py-3 px-4 font-semibold">Duration</th>
                <th className="text-left py-3 px-4 font-semibold">Created</th>
              </tr>
            </thead>
            <tbody>
              {experiments.map((exp) => (
                <tr
                  key={exp.id}
                  onClick={() => setSelectedExp(exp.id)}
                  className={`border-b border-border/50 hover:bg-accent/30 cursor-pointer transition-colors ${
                    selectedExp === exp.id ? 'bg-accent/50' : ''
                  }`}
                >
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium">{exp.name}</p>
                      <p className="text-sm text-muted-foreground">{exp.id}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(exp.status)}
                      <span className={`text-xs px-2 py-1 rounded-full capitalize ${getStatusColor(exp.status)}`}>
                        {exp.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-medium">{exp.status === 'failed' ? 'N/A' : `${(exp.accuracy * 100).toFixed(1)}%`}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-medium">{exp.status === 'failed' ? 'N/A' : `${(exp.precision * 100).toFixed(1)}%`}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-medium">{exp.status === 'failed' ? 'N/A' : `${(exp.recall * 100).toFixed(1)}%`}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-medium">{exp.status === 'failed' ? 'N/A' : `${(exp.f1 * 100).toFixed(1)}%`}</span>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">{exp.duration}</td>
                  <td className="py-4 px-4 text-muted-foreground">{exp.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Selected Experiment Details */}
      {selectedExp && (
        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">
            Experiment Details: {experiments.find(e => e.id === selectedExp)?.name}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Parameters</h4>
              <div className="space-y-2">
                {Object.entries(experiments.find(e => e.id === selectedExp)?.parameters || {}).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
                    <span className="text-sm text-muted-foreground">{key}</span>
                    <span className="text-sm font-medium">{String(value)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Metrics</h4>
              <div className="space-y-2">
                {['accuracy', 'precision', 'recall', 'f1'].map((metric) => {
                  const exp = experiments.find(e => e.id === selectedExp);
                  const value = exp?.[metric as keyof typeof exp] as number;
                  return (
                    <div key={metric} className="p-3 bg-accent/30 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground capitalize">{metric}</span>
                        <span className="text-sm font-medium">{exp?.status === 'failed' ? 'N/A' : `${(value * 100).toFixed(2)}%`}</span>
                      </div>
                      {exp?.status !== 'failed' && (
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)]"
                            style={{ width: `${value * 100}%` }}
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
