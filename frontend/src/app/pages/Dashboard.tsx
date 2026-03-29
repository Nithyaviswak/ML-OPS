import React, { useEffect, useState } from 'react';
import { FilterBar } from '../components/FilterBar';
import { MetricsChart } from '../components/MetricsChart';
import { PipelineFlow } from '../components/PipelineFlow';
import { DecisionIntelligence } from '../components/DecisionIntelligence';
import { GlassCard } from '../components/GlassCard';
import { getMetrics } from '../services/api';
import { 
  Activity, 
  Users, 
  Zap, 
  AlertCircle, 
  TrendingUp, 
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
  Lock,
  ShieldCheck,
  Server
} from 'lucide-react';

export default function Dashboard() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const metricsData = await getMetrics();
        setMetrics(metricsData);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
        setError("API Connection Failed");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statsList = [
    { 
      label: 'Model Accuracy', 
      value: metrics ? `${(metrics.accuracy * 100).toFixed(1)}%` : '0%', 
      change: '+2.1%', 
      trend: 'up', 
      icon: Activity, 
      color: 'var(--ai-blue)' 
    },
    { 
      label: 'Precision', 
      value: metrics ? `${(metrics.precision * 100).toFixed(1)}%` : '0%', 
      change: '-0.4%', 
      trend: 'down', 
      icon: Zap, 
      color: 'var(--ai-purple)' 
    },
    { 
      label: 'F1 Score', 
      value: metrics ? `${(metrics.f1 * 100).toFixed(1)}%` : '0%', 
      change: '+1.2%', 
      trend: 'up', 
      icon: ShieldCheck, 
      color: 'var(--status-success)' 
    },
    { 
      label: 'Recall', 
      value: metrics ? `${(metrics.recall * 100).toFixed(1)}%` : '0%', 
      change: '+0.8%', 
      trend: 'up', 
      icon: Clock, 
      color: 'var(--status-warning)' 
    },
  ];

  return (
    <div className="space-y-6 relative min-h-[500px]">
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/20 backdrop-blur-md rounded-3xl">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-[var(--ai-blue)] animate-spin" />
            <p className="text-sm font-semibold animate-pulse">Connecting to Production API...</p>
          </div>
        </div>
      )}
      
      {error && (
        <GlassCard className="border-[var(--status-error)] bg-[var(--status-error)]/10">
          <div className="flex items-center gap-3 text-[var(--status-error)]">
            <AlertCircle className="w-5 h-5" />
            <p className="font-bold">{error}. Please ensure Backend and MLflow are running.</p>
          </div>
        </GlassCard>
      )}

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-semibold mb-2">Systems Overview</h1>
          <p className="text-muted-foreground">Real-time performance metrics from registered models</p>
        </div>
        <FilterBar />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsList.map((stat, i) => (
          <GlassCard key={i} hover className="group">
            <div className="flex items-start justify-between">
              <div className="p-3 rounded-2xl bg-white/5 transition-transform group-hover:scale-110" style={{ color: stat.color }}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${stat.trend === 'up' ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</p>
              <h3 className="text-3xl font-bold mt-1 tabular-nums">{stat.value}</h3>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <PipelineFlow />
          <MetricsChart 
            title="Model Convergence Tracking" 
            data={[
              { name: 'Mon', accuracy: 0.941, precision: 0.925 },
              { name: 'Tue', accuracy: 0.938, precision: 0.931 },
              { name: 'Wed', accuracy: 0.945, precision: 0.940 },
              { name: 'Thu', accuracy: 0.952, precision: 0.948 },
              { name: 'Fri', accuracy: 0.948, precision: 0.942 },
              { name: 'Sat', accuracy: 0.955, precision: 0.951 },
              { name: 'Sun', accuracy: 0.962, precision: 0.958 },
            ]} 
            type="area"
            showThreshold
            dataKeys={[
              { key: 'accuracy', color: 'var(--ai-blue)', name: 'Accuracy' },
              { key: 'precision', color: 'var(--ai-purple)', name: 'Precision' }
            ]}
          />
        </div>
        <div className="space-y-6">
          <DecisionIntelligence />
          <GlassCard title="Security & Compliance">
             <div className="space-y-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                   <Lock className="w-5 h-5 text-[var(--ai-blue)]" />
                   <div>
                      <p className="text-xs font-bold">Inference Audit Log</p>
                      <p className="text-[10px] text-muted-foreground">Encryption active: AES-256</p>
                   </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                   <Server className="w-5 h-5 text-[var(--status-success)]" />
                   <div>
                      <p className="text-xs font-bold">Node Health</p>
                      <p className="text-[10px] text-muted-foreground">All clusters operational</p>
                   </div>
                </div>
             </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
