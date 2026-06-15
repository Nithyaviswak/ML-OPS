import React, { useEffect, useState, useRef } from 'react';
import { FilterBar } from '../components/FilterBar';
import { MetricsChart } from '../components/MetricsChart';
import { PipelineFlow } from '../components/PipelineFlow';
import { DecisionIntelligence } from '../components/DecisionIntelligence';
import { GlassCard } from '../components/GlassCard';
import { getMetrics } from '../services/api';
import { 
  Activity, 
  Zap, 
  AlertCircle, 
  TrendingUp, 
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
  Lock,
  ShieldCheck,
  Server,
  Wifi,
  WifiOff,
  Brain,
  BarChart3
} from 'lucide-react';

// Animated counter hook
function useAnimatedCount(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (target === 0) return;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * target);
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration]);

  return count;
}

const convergenceData = [
  { name: 'Mon', accuracy: 0.941, precision: 0.925 },
  { name: 'Tue', accuracy: 0.938, precision: 0.931 },
  { name: 'Wed', accuracy: 0.945, precision: 0.940 },
  { name: 'Thu', accuracy: 0.952, precision: 0.948 },
  { name: 'Fri', accuracy: 0.948, precision: 0.942 },
  { name: 'Sat', accuracy: 0.955, precision: 0.951 },
  { name: 'Sun', accuracy: 0.962, precision: 0.958 },
];

function StatCard({ label, value, displayValue, change, trend, icon: Icon, color }: any) {
  return (
    <GlassCard hover className="group">
      <div className="flex items-start justify-between">
        <div 
          className="p-3 rounded-2xl bg-white/5 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_currentColor/30]" 
          style={{ color }}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
          trend === 'up' ? 'text-[var(--status-success)] bg-[var(--status-success)]/10' : 'text-[var(--status-error)] bg-[var(--status-error)]/10'
        }`}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
        </div>
      </div>
      <div className="mt-4">
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">{label}</p>
        <h3 className="text-3xl font-bold mt-1 tabular-nums tracking-tight">{displayValue}</h3>
      </div>
      {/* Subtle glow bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity" 
           style={{ background: `linear-gradient(to right, transparent, ${color}, transparent)` }} />
    </GlassCard>
  );
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);

  const accuracy = useAnimatedCount(metrics ? metrics.accuracy * 100 : 0);
  const precision = useAnimatedCount(metrics ? metrics.precision * 100 : 0);
  const f1 = useAnimatedCount(metrics ? metrics.f1 * 100 : 0);
  const recall = useAnimatedCount(metrics ? metrics.recall * 100 : 0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const metricsData = await getMetrics();
        setMetrics(metricsData);
        setApiOnline(true);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
        setError("Backend API offline. Displaying fallback data.");
        setApiOnline(false);
        // Use graceful fallback data
        setMetrics({ accuracy: 0.94, precision: 0.92, recall: 0.95, f1: 0.93 });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statsList = [
    { 
      label: 'Model Accuracy', 
      value: metrics?.accuracy * 100 || 0,
      displayValue: `${accuracy.toFixed(1)}%`, 
      change: '+2.1%', trend: 'up', icon: Activity, color: 'var(--ai-blue)' 
    },
    { 
      label: 'Precision', 
      value: metrics?.precision * 100 || 0,
      displayValue: `${precision.toFixed(1)}%`, 
      change: '-0.4%', trend: 'down', icon: Zap, color: 'var(--ai-purple)' 
    },
    { 
      label: 'F1 Score', 
      value: metrics?.f1 * 100 || 0,
      displayValue: `${f1.toFixed(1)}%`, 
      change: '+1.2%', trend: 'up', icon: ShieldCheck, color: 'var(--status-success)' 
    },
    { 
      label: 'Recall', 
      value: metrics?.recall * 100 || 0,
      displayValue: `${recall.toFixed(1)}%`, 
      change: '+0.8%', trend: 'up', icon: TrendingUp, color: 'var(--status-warning)' 
    },
  ];

  return (
    <div className="space-y-6 relative min-h-[500px]">
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/30 backdrop-blur-md rounded-3xl">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Loader2 className="w-12 h-12 text-[var(--ai-blue)] animate-spin" />
              <div className="absolute inset-0 w-12 h-12 rounded-full bg-[var(--ai-blue)]/10 animate-ping" />
            </div>
            <p className="text-sm font-semibold animate-pulse text-muted-foreground">Connecting to Production API...</p>
          </div>
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <GlassCard className="border-[var(--status-warning)] bg-[var(--status-warning)]/5">
          <div className="flex items-center gap-3 text-[var(--status-warning)]">
            <WifiOff className="w-5 h-5 flex-shrink-0" />
            <p className="font-medium text-sm">{error}</p>
          </div>
        </GlassCard>
      )}

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-semibold">Systems Overview</h1>
            {/* API Status Pill */}
            {apiOnline !== null && (
              <span className={`flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                apiOnline 
                  ? 'bg-[var(--status-success)]/15 text-[var(--status-success)] border border-[var(--status-success)]/30' 
                  : 'bg-[var(--status-error)]/15 text-[var(--status-error)] border border-[var(--status-error)]/30'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${apiOnline ? 'bg-[var(--status-success)] animate-pulse' : 'bg-[var(--status-error)]'}`} />
                API {apiOnline ? 'Online' : 'Offline'}
              </span>
            )}
          </div>
          <p className="text-muted-foreground">Real-time performance metrics from registered production models</p>
        </div>
        <FilterBar />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {statsList.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <PipelineFlow />
          <MetricsChart 
            title="Model Convergence Tracking" 
            data={convergenceData}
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
          <GlassCard title="Infrastructure Health">
            <div className="space-y-3">
              {[
                { icon: Lock, label: 'Inference Audit Log', sub: 'AES-256 encryption active', color: 'var(--ai-blue)', status: 'ok' },
                { icon: Server, label: 'Cluster Health', sub: 'All 3 nodes operational', color: 'var(--status-success)', status: 'ok' },
                { icon: Brain, label: 'Model Registry', sub: 'HeartDiseaseClassifier · v3', color: 'var(--ai-purple)', status: 'ok' },
                { icon: BarChart3, label: 'MLflow Tracking', sub: metrics?.source === 'mlflow' ? 'Connected' : 'Fallback mode', color: metrics?.source === 'mlflow' ? 'var(--status-success)' : 'var(--status-warning)', status: metrics?.source === 'mlflow' ? 'ok' : 'warn' },
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3 hover:bg-white/10 transition-colors">
                  <div className="p-2 rounded-lg bg-white/5" style={{ color: item.color }}>
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate">{item.label}</p>
                    <p className="text-[10px] text-muted-foreground">{item.sub}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${item.status === 'ok' ? 'bg-[var(--status-success)]' : 'bg-[var(--status-warning)] animate-pulse'}`} />
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
