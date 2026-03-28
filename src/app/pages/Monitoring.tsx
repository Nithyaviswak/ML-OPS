import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { MetricsChart } from '../components/MetricsChart';
import { AlertTriangle, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const driftData = [
  { name: 'Week 1', user_age: 0.02, purchase_amount: 0.03, session_duration: 0.01 },
  { name: 'Week 2', user_age: 0.04, purchase_amount: 0.05, session_duration: 0.02 },
  { name: 'Week 3', user_age: 0.08, purchase_amount: 0.07, session_duration: 0.03 },
  { name: 'Week 4', user_age: 0.15, purchase_amount: 0.09, session_duration: 0.04 },
  { name: 'Week 5', user_age: 0.23, purchase_amount: 0.12, session_duration: 0.05 },
  { name: 'Week 6', user_age: 0.28, purchase_amount: 0.15, session_duration: 0.06 },
];

const predictionData = [
  { name: 'Mon', predictions: 12500, errors: 125 },
  { name: 'Tue', predictions: 15200, errors: 152 },
  { name: 'Wed', predictions: 18900, errors: 189 },
  { name: 'Thu', predictions: 16700, errors: 167 },
  { name: 'Fri', predictions: 21300, errors: 213 },
  { name: 'Sat', predictions: 8900, errors: 89 },
  { name: 'Sun', predictions: 7500, errors: 75 },
];

const features = [
  { name: 'user_age', drift: 0.28, threshold: 0.20, trend: 'up', severity: 'high' },
  { name: 'purchase_amount', drift: 0.15, threshold: 0.20, trend: 'up', severity: 'medium' },
  { name: 'session_duration', drift: 0.06, threshold: 0.20, trend: 'stable', severity: 'low' },
  { name: 'cart_items', drift: 0.11, threshold: 0.20, trend: 'up', severity: 'low' },
  { name: 'page_views', drift: 0.04, threshold: 0.20, trend: 'down', severity: 'low' },
  { name: 'time_on_site', drift: 0.08, threshold: 0.20, trend: 'stable', severity: 'low' },
  { name: 'bounce_rate', drift: 0.19, threshold: 0.20, trend: 'up', severity: 'medium' },
  { name: 'conversion_rate', drift: 0.03, threshold: 0.20, trend: 'stable', severity: 'low' },
];

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'high':
      return 'bg-[var(--status-error)]/20 text-[var(--status-error)]';
    case 'medium':
      return 'bg-[var(--status-warning)]/20 text-[var(--status-warning)]';
    case 'low':
      return 'bg-[var(--status-info)]/20 text-[var(--status-info)]';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up':
      return <TrendingUp className="w-4 h-4" />;
    case 'down':
      return <TrendingDown className="w-4 h-4" />;
    case 'stable':
      return <Minus className="w-4 h-4" />;
    default:
      return null;
  }
};

export default function Monitoring() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">Monitoring</h1>
        <p className="text-muted-foreground">Track data drift and model performance in real-time</p>
      </div>

      {/* Alert Banner */}
      <GlassCard className="border-l-4 border-[var(--status-error)]">
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-lg bg-[var(--status-error)]/20">
            <AlertTriangle className="w-5 h-5 text-[var(--status-error)]" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold mb-1">High Data Drift Detected</h3>
            <p className="text-sm text-muted-foreground mb-3">
              The feature <span className="font-medium text-foreground">user_age</span> has exceeded the drift threshold. 
              Model retraining is recommended.
            </p>
            <div className="flex gap-3">
              <button className="px-4 py-2 text-sm rounded-lg bg-[var(--status-error)]/20 text-[var(--status-error)] hover:bg-[var(--status-error)]/30 transition-colors">
                View Details
              </button>
              <button className="px-4 py-2 text-sm rounded-lg bg-accent hover:bg-accent/70 transition-colors">
                Trigger Retraining
              </button>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricsChart
          title="Data Drift Over Time"
          data={driftData}
          type="area"
          dataKeys={[
            { key: 'user_age', color: 'var(--status-error)', name: 'User Age' },
            { key: 'purchase_amount', color: 'var(--status-warning)', name: 'Purchase Amount' },
            { key: 'session_duration', color: 'var(--status-info)', name: 'Session Duration' },
          ]}
        />
        <MetricsChart
          title="Prediction Volume & Errors"
          data={predictionData}
          type="bar"
          dataKeys={[
            { key: 'predictions', color: 'var(--ai-blue)', name: 'Predictions' },
            { key: 'errors', color: 'var(--status-error)', name: 'Errors' },
          ]}
        />
      </div>

      {/* Feature Drift Table */}
      <GlassCard>
        <h3 className="text-lg font-semibold mb-4">Feature Drift Analysis</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Feature</th>
                <th className="text-left py-3 px-4 font-semibold">Drift Score</th>
                <th className="text-left py-3 px-4 font-semibold">Threshold</th>
                <th className="text-left py-3 px-4 font-semibold">Trend</th>
                <th className="text-left py-3 px-4 font-semibold">Severity</th>
                <th className="text-left py-3 px-4 font-semibold">Progress</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature) => (
                <tr
                  key={feature.name}
                  className="border-b border-border/50 hover:bg-accent/30 transition-colors"
                >
                  <td className="py-4 px-4">
                    <span className="font-medium font-mono">{feature.name}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`font-semibold ${
                      feature.drift > feature.threshold 
                        ? 'text-[var(--status-error)]' 
                        : feature.drift > feature.threshold * 0.7
                        ? 'text-[var(--status-warning)]'
                        : 'text-[var(--status-success)]'
                    }`}>
                      {(feature.drift * 100).toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">
                    {(feature.threshold * 100).toFixed(0)}%
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      {getTrendIcon(feature.trend)}
                      <span className="capitalize">{feature.trend}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${getSeverityColor(feature.severity)}`}>
                      {feature.severity}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            feature.drift > feature.threshold 
                              ? 'bg-[var(--status-error)]' 
                              : feature.drift > feature.threshold * 0.7
                              ? 'bg-[var(--status-warning)]'
                              : 'bg-[var(--status-success)]'
                          }`}
                          style={{ width: `${(feature.drift / feature.threshold) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-12">
                        {((feature.drift / feature.threshold) * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard hover>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Features Monitored</p>
            <p className="text-3xl font-semibold">24</p>
          </div>
        </GlassCard>
        <GlassCard hover>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">High Drift</p>
            <p className="text-3xl font-semibold text-[var(--status-error)]">1</p>
          </div>
        </GlassCard>
        <GlassCard hover>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Medium Drift</p>
            <p className="text-3xl font-semibold text-[var(--status-warning)]">2</p>
          </div>
        </GlassCard>
        <GlassCard hover>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Avg Drift Score</p>
            <p className="text-3xl font-semibold">12.1%</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
