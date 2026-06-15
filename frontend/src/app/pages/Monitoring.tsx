import React, { useEffect, useState, useCallback } from 'react';
import { GlassCard } from '../components/GlassCard';
import { MetricsChart } from '../components/MetricsChart';
import { getDrift } from '../services/api';
import { 
  AlertTriangle, 
  RefreshCcw, 
  Activity,
  ArrowRight,
  ShieldAlert,
  Loader2,
  CheckCircle2,
  Clock,
  Wifi,
  WifiOff,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

const driftData = [
  { name: 'Week 1', age: 0.02, chol: 0.01, trestbps: 0.01 },
  { name: 'Week 2', age: 0.04, chol: 0.02, trestbps: 0.02 },
  { name: 'Week 3', age: 0.08, chol: 0.04, trestbps: 0.03 },
  { name: 'Week 4', age: 0.15, chol: 0.06, trestbps: 0.03 },
  { name: 'Week 5', age: 0.23, chol: 0.09, trestbps: 0.05 },
  { name: 'Week 6', age: 0.28, chol: 0.10, trestbps: 0.06 },
];

const featureFallback = [
  { name: 'age', drift: 0.28, status: 'drift', action: 'Retrain Model', impact: 'Substantial', trend: 'up' },
  { name: 'chol', drift: 0.10, status: 'warning', action: 'Monitor closely', impact: 'Moderate', trend: 'up' },
  { name: 'trestbps', drift: 0.06, status: 'stable', action: 'No action', impact: 'Negligible', trend: 'stable' },
  { name: 'thalach', drift: 0.03, status: 'stable', action: 'No action', impact: 'Negligible', trend: 'stable' },
  { name: 'oldpeak', drift: 0.02, status: 'stable', action: 'No action', impact: 'Negligible', trend: 'stable' },
];

export default function Monitoring() {
  const [drift, setDrift] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchDrift = useCallback(async (isManual = false) => {
    try {
      if (isManual) setIsRefreshing(true);
      else setLoading(true);
      setError(null);
      const data = await getDrift();
      setDrift(data);
      setLastUpdated(new Date());
    } catch (err: any) {
      console.error("Drift fetch failed:", err);
      setError(err?.message || "Failed to fetch drift data from API.");
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDrift();
    // Auto-refresh every 60 seconds
    const interval = setInterval(() => fetchDrift(), 60_000);
    return () => clearInterval(interval);
  }, [fetchDrift]);

  const features = drift?.features || featureFallback;
  const driftScore = drift?.drift_score ?? 0;
  const driftedFeatures = drift?.number_of_drifted_features ?? 1;
  const driftShare = drift?.share_of_drifted_features ?? 0.33;

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'drift': return 'bg-[var(--status-error)]/20 text-[var(--status-error)]';
      case 'warning': return 'bg-[var(--status-warning)]/20 text-[var(--status-warning)]';
      default: return 'bg-[var(--status-success)]/20 text-[var(--status-success)]';
    }
  };

  return (
    <div className="space-y-6 relative min-h-[500px]">
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/30 backdrop-blur-md rounded-3xl">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-10 h-10 animate-spin text-[var(--ai-blue)]" />
            <p className="text-sm font-medium text-muted-foreground">Fetching drift analysis...</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Smart Monitoring</h1>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            {error ? (
              <span className="flex items-center gap-1.5 text-[var(--status-error)]">
                <WifiOff className="w-4 h-4" />
                API Offline — showing cached data
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-[var(--status-success)]">
                <Wifi className="w-4 h-4" />
                Evidently AI · Live Analysis
              </span>
            )}
            {lastUpdated && (
              <span className="flex items-center gap-1 text-xs opacity-60">
                <Clock className="w-3 h-3" />
                Updated {lastUpdated.toLocaleTimeString()}
              </span>
            )}
          </div>
        </div>
        <button 
          onClick={() => fetchDrift(true)}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-xl border border-white/10 hover:bg-accent transition-all text-sm font-medium disabled:opacity-50"
        >
          <RefreshCcw className={`w-4 h-4 text-[var(--ai-blue)] ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Refreshing...' : 'Re-run Analysis'}
        </button>
      </div>

      {/* Drift Alert Banner */}
      {drift?.drift_detected && (
        <GlassCard className="border-l-4 border-[var(--status-error)] bg-[var(--status-error)]/5">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-[var(--status-error)]/20 text-[var(--status-error)] flex-shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-lg">Dataset Drift Detected</h3>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-[var(--status-error)] text-white font-bold animate-pulse">
                  ACTION REQUIRED
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Drift score of <strong>{(driftScore * 100).toFixed(1)}%</strong> detected — 
                <strong> {driftedFeatures}</strong> feature{driftedFeatures !== 1 ? 's' : ''} outside acceptable threshold. 
                Model retraining is recommended.
              </p>
              <button className="flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-xl bg-[var(--status-error)] text-white hover:opacity-90 transition-opacity">
                <RefreshCcw className="w-4 h-4" />
                Trigger Automated Retrain
              </button>
            </div>
          </div>
        </GlassCard>
      )}

      {!drift?.drift_detected && !loading && (
        <GlassCard className="border-l-4 border-[var(--status-success)] bg-[var(--status-success)]/5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[var(--status-success)]" />
            <p className="text-sm font-medium text-[var(--status-success)]">
              No significant dataset drift detected. Production model is stable.
            </p>
          </div>
        </GlassCard>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MetricsChart
            title="Statistical Drift Dynamics (per Feature)"
            data={driftData}
            type="area"
            dataKeys={[
              { key: 'age', color: 'var(--status-error)', name: 'Age' },
              { key: 'chol', color: 'var(--status-warning)', name: 'Cholesterol' },
              { key: 'trestbps', color: 'var(--ai-blue)', name: 'Blood Pressure' },
            ]}
          />
        </div>

        {/* Impact Assessment */}
        <div className="space-y-4">
          <GlassCard title="Impact Assessment">
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-accent/20 border border-white/5">
                <p className="text-xs text-muted-foreground uppercase font-bold mb-1">Overall Drift Score</p>
                <p className={`text-3xl font-bold ${driftScore > 0.2 ? 'text-[var(--status-error)]' : 'text-[var(--status-success)]'}`}>
                  {(driftScore * 100).toFixed(1)}%
                </p>
                <div className="mt-2 w-full h-1.5 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${driftScore > 0.2 ? 'bg-[var(--status-error)]' : 'bg-[var(--status-success)]'}`}
                    style={{ width: `${Math.min(driftScore * 100, 100)}%` }}
                  />
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-accent/20 border border-white/5">
                <p className="text-xs text-muted-foreground uppercase font-bold mb-1">Drifted Features</p>
                <p className={`text-3xl font-bold ${driftedFeatures > 0 ? 'text-[var(--status-error)]' : 'text-[var(--status-success)]'}`}>
                  {driftedFeatures}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-accent/20 border border-white/5">
                <p className="text-xs text-muted-foreground uppercase font-bold mb-1">Feature Share Drifted</p>
                <p className="text-3xl font-bold">{(driftShare * 100).toFixed(1)}%</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Feature Health Matrix */}
      <GlassCard title="Feature Health Matrix">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-xs text-muted-foreground uppercase font-bold">
                <th className="pb-4 pt-2">Feature</th>
                <th className="pb-4 pt-2">Drift Score</th>
                <th className="pb-4 pt-2">Progress</th>
                <th className="pb-4 pt-2">Status</th>
                <th className="pb-4 pt-2">Recommended Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {features.map((f: any, i: number) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 font-mono font-medium text-sm">{f.name}</td>
                  <td className="py-4 font-semibold">
                    <span className={
                      f.drift > 0.2 ? 'text-[var(--status-error)]' : 
                      f.drift > 0.1 ? 'text-[var(--status-warning)]' : 
                      'text-[var(--status-success)]'
                    }>
                      {(f.drift * 100).toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-4 w-32">
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-700 ${
                          f.drift > 0.2 ? 'bg-[var(--status-error)]' :
                          f.drift > 0.1 ? 'bg-[var(--status-warning)]' :
                          'bg-[var(--status-success)]'
                        }`}
                        style={{ width: `${Math.min(f.drift * 100 / 0.5 * 100, 100)}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${getStatusStyle(f.status)}`}>
                      {f.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2 text-xs hover:text-[var(--ai-blue)] cursor-pointer group transition-colors">
                      <span>{f.action || 'No action'}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
