import React, { useEffect, useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { MetricsChart } from '../components/MetricsChart';
import { getDrift } from '../services/api';
import { 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  RefreshCcw, 
  Activity,
  ArrowRight,
  ShieldAlert,
  Loader2
} from 'lucide-react';

const driftData = [
  { name: 'Week 1', user_age: 0.02, purchase_amount: 0.03, session_duration: 0.01 },
  { name: 'Week 2', user_age: 0.04, purchase_amount: 0.05, session_duration: 0.02 },
  { name: 'Week 3', user_age: 0.08, purchase_amount: 0.07, session_duration: 0.03 },
  { name: 'Week 4', user_age: 0.15, purchase_amount: 0.09, session_duration: 0.04 },
  { name: 'Week 5', user_age: 0.23, purchase_amount: 0.12, session_duration: 0.05 },
  { name: 'Week 6', user_age: 0.28, purchase_amount: 0.15, session_duration: 0.06 },
];

export default function Monitoring() {
  const [drift, setDrift] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDrift = async () => {
      try {
        const data = await getDrift();
        setDrift(data);
      } catch (err) {
        console.error("Drift fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDrift();
  }, []);

  const features = drift?.features || [
    { name: 'user_age', drift: 0.28, status: 'drift', action: 'Retrain Model', impact: 'Substantial' },
    { name: 'purchase_amount', drift: 0.15, status: 'stable', action: 'Monitor closely', impact: 'Moderate' },
    { name: 'session_duration', drift: 0.06, status: 'stable', action: 'No action', impact: 'Negligible' },
  ];

  return (
    <div className="space-y-6 relative min-h-[500px]">
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/20 backdrop-blur-md rounded-3xl">
          <Loader2 className="w-10 h-10 animate-spin text-[var(--ai-blue)]" />
        </div>
      )}

      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Smart Monitoring</h1>
          <p className="text-muted-foreground">AI-powered drift detection via Evidently AI</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-xl border border-white/10 hover:bg-accent transition-all text-sm font-medium">
          <Activity className="w-4 h-4 text-[var(--ai-blue)]" />
          Re-run Analysis
        </button>
      </div>

      {drift?.drift_detected && (
        <GlassCard className="border-l-4 border-[var(--status-error)] bg-[var(--status-error)]/5">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-[var(--status-error)]/20 text-[var(--status-error)]">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                 <h3 className="font-bold text-lg">Critical Drift Detected</h3>
                 <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--status-error)] text-white font-bold animate-pulse">ACTION REQUIRED</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Dataset drift detected (Score: {drift.drift_score}). Retraining is recommended for the production model.
              </p>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-[var(--status-error)] text-white hover:opacity-90">
                <RefreshCcw className="w-4 h-4" />
                Trigger Automated Retrain
              </button>
            </div>
          </div>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
           <MetricsChart
            title="Statistical Data Drift Dynamics"
            data={driftData}
            type="area"
            dataKeys={[
              { key: 'user_age', color: 'var(--status-error)', name: 'User Age' },
              { key: 'purchase_amount', color: 'var(--status-warning)', name: 'Purchase Amount' },
            ]}
          />
        </div>
        <GlassCard title="Impact Assessment">
          <div className="space-y-4">
             <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <p className="text-xs text-muted-foreground uppercase font-bold mb-2">Drifted Features</p>
                <p className="text-2xl font-bold text-[var(--status-error)]">{drift?.number_of_drifted_features || 1}</p>
             </div>
             <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <p className="text-xs text-muted-foreground uppercase font-bold mb-2">Drift Share</p>
                <p className="text-2xl font-bold">{( (drift?.share_of_drifted_features || 0.33) * 100).toFixed(1)}%</p>
             </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard title="Feature Health Matrix">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="border-b border-white/10 text-xs text-muted-foreground uppercase font-bold">
                     <th className="pb-4 pt-2">Feature</th>
                     <th className="pb-4 pt-2">Drift Score</th>
                     <th className="pb-4 pt-2">Status</th>
                     <th className="pb-4 pt-2">Action</th>
                  </tr>
               </thead>
               <tbody className="text-sm">
                  {features.map((f: any, i: number) => (
                     <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                        <td className="py-4 font-mono font-medium">{f.name}</td>
                        <td className="py-4">{(f.drift * 100).toFixed(1)}%</td>
                        <td className="py-4">
                           <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              f.status === 'drift' ? 'bg-[var(--status-error)]/20 text-[var(--status-error)]' : 'bg-[var(--status-success)]/20 text-[var(--status-success)]'
                           }`}>
                              {f.status}
                           </span>
                        </td>
                        <td className="py-4">
                           <div className="flex items-center gap-2 text-xs hover:text-[var(--ai-blue)] cursor-pointer">
                              <span>{f.action || 'No action'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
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
