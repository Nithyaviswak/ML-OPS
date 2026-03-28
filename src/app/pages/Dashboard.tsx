import React from 'react';
import { StatsCard } from '../components/StatsCard';
import { MetricsChart } from '../components/MetricsChart';
import { GlassCard } from '../components/GlassCard';
import { 
  Target, 
  TrendingUp, 
  Boxes, 
  Activity, 
  AlertTriangle, 
  CheckCircle2,
  Clock,
  Zap
} from 'lucide-react';

// Mock data
const performanceData = [
  { name: 'Week 1', accuracy: 0.92, precision: 0.89, recall: 0.88, f1: 0.885 },
  { name: 'Week 2', accuracy: 0.93, precision: 0.91, recall: 0.89, f1: 0.90 },
  { name: 'Week 3', accuracy: 0.94, precision: 0.92, recall: 0.91, f1: 0.915 },
  { name: 'Week 4', accuracy: 0.95, precision: 0.93, recall: 0.92, f1: 0.925 },
  { name: 'Week 5', accuracy: 0.96, precision: 0.94, recall: 0.93, f1: 0.935 },
  { name: 'Week 6', accuracy: 0.96, precision: 0.95, recall: 0.94, f1: 0.945 },
];

const trafficData = [
  { name: 'Mon', requests: 12500, latency: 45 },
  { name: 'Tue', requests: 15200, latency: 42 },
  { name: 'Wed', requests: 18900, latency: 48 },
  { name: 'Thu', requests: 16700, latency: 44 },
  { name: 'Fri', requests: 21300, latency: 50 },
  { name: 'Sat', requests: 8900, latency: 38 },
  { name: 'Sun', requests: 7500, latency: 35 },
];

const recentExperiments = [
  { id: 'exp-1247', name: 'XGBoost Hyperparameter Tuning', accuracy: 0.945, status: 'completed', time: '2h ago' },
  { id: 'exp-1246', name: 'Neural Network Architecture Search', accuracy: 0.938, status: 'completed', time: '5h ago' },
  { id: 'exp-1245', name: 'Feature Engineering v3', accuracy: 0.951, status: 'completed', time: '8h ago' },
  { id: 'exp-1244', name: 'Ensemble Model Testing', accuracy: 0.942, status: 'running', time: '12h ago' },
];

const driftAlerts = [
  { feature: 'user_age', severity: 'high', drift: 0.23, timestamp: '1h ago' },
  { feature: 'purchase_amount', severity: 'medium', drift: 0.12, timestamp: '3h ago' },
  { feature: 'session_duration', severity: 'low', drift: 0.05, timestamp: '6h ago' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Monitor your ML models in production</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Model Accuracy"
          value="96.2%"
          change="+2.4% from last week"
          changeType="positive"
          icon={Target}
          color="var(--ai-blue)"
        />
        <StatsCard
          title="Active Experiments"
          value="12"
          change="4 running now"
          changeType="neutral"
          icon={TrendingUp}
          color="var(--ai-purple)"
        />
        <StatsCard
          title="Models Deployed"
          value="8"
          change="2 in staging"
          changeType="neutral"
          icon={Boxes}
          color="var(--status-success)"
        />
        <StatsCard
          title="API Uptime"
          value="99.8%"
          change="+0.1% this month"
          changeType="positive"
          icon={Activity}
          color="var(--status-info)"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricsChart
          title="Model Performance Metrics"
          data={performanceData}
          type="line"
          dataKeys={[
            { key: 'accuracy', color: 'var(--ai-blue)', name: 'Accuracy' },
            { key: 'precision', color: 'var(--ai-purple)', name: 'Precision' },
            { key: 'recall', color: 'var(--status-success)', name: 'Recall' },
            { key: 'f1', color: 'var(--status-warning)', name: 'F1 Score' },
          ]}
        />
        <MetricsChart
          title="API Traffic & Latency"
          data={trafficData}
          type="bar"
          dataKeys={[
            { key: 'requests', color: 'var(--ai-blue)', name: 'Requests (k)' },
          ]}
        />
      </div>

      {/* Recent Experiments & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Experiments */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Experiments</h3>
            <button className="text-sm text-[var(--ai-blue)] hover:underline">View all</button>
          </div>
          <div className="space-y-3">
            {recentExperiments.map((exp) => (
              <div key={exp.id} className="p-4 bg-accent/30 rounded-xl hover:bg-accent/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium mb-1">{exp.name}</p>
                    <p className="text-sm text-muted-foreground">{exp.id}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      {exp.status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-[var(--status-success)]" />
                      ) : (
                        <Clock className="w-4 h-4 text-[var(--status-warning)]" />
                      )}
                      <span className="text-sm capitalize">{exp.status}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{exp.time}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)]"
                      style={{ width: `${exp.accuracy * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium">{(exp.accuracy * 100).toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Data Drift Alerts */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Data Drift Alerts</h3>
            <button className="text-sm text-[var(--ai-blue)] hover:underline">View all</button>
          </div>
          <div className="space-y-3">
            {driftAlerts.map((alert, idx) => (
              <div key={idx} className="p-4 bg-accent/30 rounded-xl hover:bg-accent/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`p-2 rounded-lg ${
                      alert.severity === 'high' 
                        ? 'bg-[var(--status-error)]/20' 
                        : alert.severity === 'medium'
                        ? 'bg-[var(--status-warning)]/20'
                        : 'bg-[var(--status-info)]/20'
                    }`}>
                      <AlertTriangle className={`w-5 h-5 ${
                        alert.severity === 'high' 
                          ? 'text-[var(--status-error)]' 
                          : alert.severity === 'medium'
                          ? 'text-[var(--status-warning)]'
                          : 'text-[var(--status-info)]'
                      }`} />
                    </div>
                    <div>
                      <p className="font-medium mb-1">{alert.feature}</p>
                      <p className="text-sm text-muted-foreground">
                        Drift detected: {(alert.drift * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      alert.severity === 'high'
                        ? 'bg-[var(--status-error)]/20 text-[var(--status-error)]'
                        : alert.severity === 'medium'
                        ? 'bg-[var(--status-warning)]/20 text-[var(--status-warning)]'
                        : 'bg-[var(--status-info)]/20 text-[var(--status-info)]'
                    }`}>
                      {alert.severity}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">{alert.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Deployment Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard hover>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-[var(--status-success)]/20">
              <Zap className="w-5 h-5 text-[var(--status-success)]" />
            </div>
            <h4 className="font-semibold">API Health</h4>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Status</span>
              <span className="text-sm font-medium text-[var(--status-success)]">Healthy</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Response Time</span>
              <span className="text-sm font-medium">42ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Requests/min</span>
              <span className="text-sm font-medium">1,247</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard hover>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-[var(--ai-blue)]/20">
              <Activity className="w-5 h-5 text-[var(--ai-blue)]" />
            </div>
            <h4 className="font-semibold">Latency</h4>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">P50</span>
              <span className="text-sm font-medium">35ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">P95</span>
              <span className="text-sm font-medium">78ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">P99</span>
              <span className="text-sm font-medium">124ms</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard hover>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-[var(--ai-purple)]/20">
              <Target className="w-5 h-5 text-[var(--ai-purple)]" />
            </div>
            <h4 className="font-semibold">Model Serving</h4>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Predictions/min</span>
              <span className="text-sm font-medium">1,247</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Success Rate</span>
              <span className="text-sm font-medium">99.9%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Active Models</span>
              <span className="text-sm font-medium">8</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
