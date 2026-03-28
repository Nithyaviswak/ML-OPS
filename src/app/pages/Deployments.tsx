import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { MetricsChart } from '../components/MetricsChart';
import { 
  Rocket, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Globe, 
  Server,
  Clock,
  AlertCircle
} from 'lucide-react';

const deployments = [
  {
    id: 'deploy-001',
    name: 'Churn Predictor API',
    status: 'healthy',
    uptime: 99.98,
    requests: 1247000,
    latency: { p50: 35, p95: 78, p99: 124 },
    endpoint: 'https://api.mlops.io/churn/predict',
    version: 'v3.2.1',
    region: 'us-east-1',
    replicas: 3,
  },
  {
    id: 'deploy-002',
    name: 'Recommendation Engine',
    status: 'healthy',
    uptime: 99.95,
    requests: 892000,
    latency: { p50: 42, p95: 95, p99: 156 },
    endpoint: 'https://api.mlops.io/recommend',
    version: 'v2.5.0',
    region: 'us-west-2',
    replicas: 4,
  },
  {
    id: 'deploy-003',
    name: 'Fraud Detection',
    status: 'degraded',
    uptime: 98.75,
    requests: 2145000,
    latency: { p50: 28, p95: 82, p99: 145 },
    endpoint: 'https://api.mlops.io/fraud/check',
    version: 'v4.1.2',
    region: 'eu-west-1',
    replicas: 5,
  },
];

const latencyData = [
  { name: '00:00', p50: 32, p95: 75, p99: 120 },
  { name: '04:00', p50: 28, p95: 68, p99: 110 },
  { name: '08:00', p50: 45, p95: 95, p99: 145 },
  { name: '12:00', p50: 52, p95: 105, p99: 165 },
  { name: '16:00', p50: 48, p95: 98, p99: 152 },
  { name: '20:00', p50: 38, p95: 82, p99: 135 },
];

const throughputData = [
  { name: 'Mon', requests: 125000, errors: 125 },
  { name: 'Tue', requests: 152000, errors: 152 },
  { name: 'Wed', requests: 189000, errors: 189 },
  { name: 'Thu', requests: 167000, errors: 167 },
  { name: 'Fri', requests: 213000, errors: 213 },
  { name: 'Sat', requests: 89000, errors: 89 },
  { name: 'Sun', requests: 75000, errors: 75 },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'healthy':
      return 'bg-[var(--status-success)]/20 text-[var(--status-success)]';
    case 'degraded':
      return 'bg-[var(--status-warning)]/20 text-[var(--status-warning)]';
    case 'down':
      return 'bg-[var(--status-error)]/20 text-[var(--status-error)]';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'healthy':
      return <CheckCircle2 className="w-4 h-4" />;
    case 'degraded':
      return <AlertCircle className="w-4 h-4" />;
    case 'down':
      return <AlertCircle className="w-4 h-4" />;
    default:
      return null;
  }
};

export default function Deployments() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Deployments</h1>
          <p className="text-muted-foreground">Monitor API health, latency, and uptime</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] text-white hover:scale-105 transition-transform">
          <Rocket className="w-4 h-4" />
          New Deployment
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard hover>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[var(--status-success)]/20">
              <CheckCircle2 className="w-5 h-5 text-[var(--status-success)]" />
            </div>
            <h4 className="font-semibold">Avg Uptime</h4>
          </div>
          <p className="text-3xl font-semibold">99.56%</p>
          <p className="text-sm text-muted-foreground mt-1">Last 30 days</p>
        </GlassCard>

        <GlassCard hover>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[var(--ai-blue)]/20">
              <Activity className="w-5 h-5 text-[var(--ai-blue)]" />
            </div>
            <h4 className="font-semibold">Total Requests</h4>
          </div>
          <p className="text-3xl font-semibold">4.28M</p>
          <p className="text-sm text-muted-foreground mt-1">This week</p>
        </GlassCard>

        <GlassCard hover>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[var(--ai-purple)]/20">
              <Clock className="w-5 h-5 text-[var(--ai-purple)]" />
            </div>
            <h4 className="font-semibold">Avg Latency</h4>
          </div>
          <p className="text-3xl font-semibold">38ms</p>
          <p className="text-sm text-muted-foreground mt-1">P50 across all APIs</p>
        </GlassCard>

        <GlassCard hover>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[var(--status-success)]/20">
              <Zap className="w-5 h-5 text-[var(--status-success)]" />
            </div>
            <h4 className="font-semibold">Success Rate</h4>
          </div>
          <p className="text-3xl font-semibold">99.9%</p>
          <p className="text-sm text-muted-foreground mt-1">Last 24 hours</p>
        </GlassCard>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricsChart
          title="API Latency (ms)"
          data={latencyData}
          type="line"
          dataKeys={[
            { key: 'p50', color: 'var(--status-success)', name: 'P50' },
            { key: 'p95', color: 'var(--status-warning)', name: 'P95' },
            { key: 'p99', color: 'var(--status-error)', name: 'P99' },
          ]}
        />
        <MetricsChart
          title="Request Throughput"
          data={throughputData}
          type="area"
          dataKeys={[
            { key: 'requests', color: 'var(--ai-blue)', name: 'Requests' },
          ]}
        />
      </div>

      {/* Deployments List */}
      <div className="space-y-4">
        {deployments.map((deployment) => (
          <GlassCard key={deployment.id}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--ai-blue)] to-[var(--ai-purple)]">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold">{deployment.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full capitalize flex items-center gap-1 ${getStatusColor(deployment.status)}`}>
                      {getStatusIcon(deployment.status)}
                      {deployment.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Globe className="w-4 h-4" />
                      {deployment.region}
                    </span>
                    <span className="flex items-center gap-1">
                      <Server className="w-4 h-4" />
                      {deployment.replicas} replicas
                    </span>
                    <span className="font-mono">{deployment.version}</span>
                  </div>
                </div>
              </div>
              <button className="px-4 py-2 text-sm rounded-lg bg-accent hover:bg-accent/70 transition-colors">
                Details
              </button>
            </div>

            <div className="p-3 bg-accent/20 rounded-lg mb-4">
              <p className="text-sm text-muted-foreground mb-1">Endpoint</p>
              <code className="text-sm font-mono">{deployment.endpoint}</code>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-3 bg-accent/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Uptime</p>
                <p className="text-lg font-semibold">{deployment.uptime}%</p>
              </div>
              <div className="p-3 bg-accent/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Requests</p>
                <p className="text-lg font-semibold">{(deployment.requests / 1000000).toFixed(2)}M</p>
              </div>
              <div className="p-3 bg-accent/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">P50 Latency</p>
                <p className="text-lg font-semibold">{deployment.latency.p50}ms</p>
              </div>
              <div className="p-3 bg-accent/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">P95 Latency</p>
                <p className="text-lg font-semibold">{deployment.latency.p95}ms</p>
              </div>
              <div className="p-3 bg-accent/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">P99 Latency</p>
                <p className="text-lg font-semibold">{deployment.latency.p99}ms</p>
              </div>
            </div>

            {deployment.status === 'degraded' && (
              <div className="mt-4 p-3 bg-[var(--status-warning)]/10 border border-[var(--status-warning)]/30 rounded-lg">
                <p className="text-sm text-[var(--status-warning)]">
                  ⚠️ Performance degradation detected. Consider scaling up or checking logs.
                </p>
              </div>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
