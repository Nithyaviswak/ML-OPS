import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { MetricsChart } from '../components/MetricsChart';
import { 
  Globe, 
  Server, 
  Zap, 
  ShieldCheck, 
  Terminal, 
  Activity,
  BarChart3,
  ExternalLink,
  Code
} from 'lucide-react';

const latencyData = [
  { name: '0ms', count: 0 },
  { name: '20ms', count: 120 },
  { name: '40ms', count: 450 },
  { name: '60ms', count: 320 },
  { name: '80ms', count: 180 },
  { name: '100ms', count: 90 },
  { name: '120ms', count: 40 },
  { name: '150ms+', count: 10 },
];

const endpoints = [
  { name: 'Predict Prod', url: '/v2/predict', method: 'POST', status: 'healthy', latency: '42ms', uptime: '99.9%' },
  { name: 'Drift Check', url: '/v2/monitor/drift', method: 'GET', status: 'healthy', latency: '12ms', uptime: '100%' },
  { name: 'Retrain Hook', url: '/v2/train/trigger', method: 'POST', status: 'degraded', latency: '245ms', uptime: '98.5%' },
];

export default function Deployments() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Live Deployments</h1>
          <p className="text-muted-foreground">Manage service endpoints and traffic distribution</p>
        </div>
        <div className="flex gap-2">
           <span className="flex items-center gap-2 text-xs font-bold text-[var(--status-success)] bg-[var(--status-success)]/10 px-3 py-1.5 rounded-full border border-[var(--status-success)]/30">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--status-success)] animate-pulse" />
              SYSTEM OPERATIONAL
           </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* API Endpoint List */}
        <div className="lg:col-span-2 space-y-6">
           <GlassCard title="Active Endpoints">
              <div className="space-y-3">
                 {endpoints.map((ep, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all flex items-center justify-between group">
                       <div className="flex items-center gap-4">
                          <div className={`p-2.5 rounded-xl ${ep.status === 'healthy' ? 'bg-[var(--status-success)]/10 text-[var(--status-success)]' : 'bg-[var(--status-warning)]/10 text-[var(--status-warning)]'}`}>
                             <Server className="w-5 h-5" />
                          </div>
                          <div>
                             <h4 className="font-bold text-sm">{ep.name}</h4>
                             <div className="flex items-center gap-2 mt-0.5">
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${ep.method === 'POST' ? 'bg-[var(--ai-blue)]/20 text-[var(--ai-blue)]' : 'bg-[var(--ai-purple)]/20 text-[var(--ai-purple)]'}`}>
                                   {ep.method}
                                </span>
                                <code className="text-xs text-muted-foreground">{ep.url}</code>
                             </div>
                          </div>
                       </div>
                       <div className="flex items-center gap-6 text-right">
                          <div>
                             <p className="text-[10px] text-muted-foreground uppercase font-bold">Latency</p>
                             <p className="text-sm font-semibold">{ep.latency}</p>
                          </div>
                          <div>
                             <p className="text-[10px] text-muted-foreground uppercase font-bold">Uptime</p>
                             <p className="text-sm font-semibold">{ep.uptime}</p>
                          </div>
                          <button className="p-2 opacity-0 group-hover:opacity-100 transition-opacity bg-accent rounded-lg text-muted-foreground hover:text-foreground">
                             <ExternalLink className="w-4 h-4" />
                          </button>
                       </div>
                    </div>
                 ))}
              </div>
           </GlassCard>

           <GlassCard title="Latency Distribution (All Services)">
              <MetricsChart 
                 title=""
                 data={latencyData}
                 type="bar"
                 dataKeys={[{ key: 'count', color: 'var(--ai-blue)', name: 'Request Count' }]}
              />
           </GlassCard>
        </div>

        {/* Global Deployment Stats */}
        <div className="space-y-6">
           <GlassCard className="bg-gradient-to-br from-[var(--ai-blue)]/20 to-[var(--ai-purple)]/20 border-white/10">
              <div className="flex items-center gap-3 mb-4">
                 <ShieldCheck className="w-6 h-6 text-white" />
                 <h4 className="font-bold text-white">Security & Auth</h4>
              </div>
              <p className="text-xs text-blue-100/70 mb-4 leading-relaxed">
                 All endpoints are protected by mTLS and JWT validation. Deployment region: <strong>us-east-1</strong>.
              </p>
              <button className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl transition-all border border-white/20">
                 Manage API Keys
              </button>
           </GlassCard>

           <GlassCard title="Error Rate Tracking">
              <div className="flex items-center justify-center p-6 bg-accent/20 rounded-2xl mb-4">
                 <div className="text-center">
                    <p className="text-4xl font-bold text-[var(--status-success)]">0.02%</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold mt-2">HTTP 5xx Errors</p>
                 </div>
              </div>
              <div className="space-y-3">
                 <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Traffic routing</span>
                    <span className="font-medium text-[var(--status-success)]">Canary (10%)</span>
                 </div>
                 <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--ai-blue)]" style={{ width: '10%' }} />
                 </div>
              </div>
           </GlassCard>

           <GlassCard title="CLI Deployment">
              <div className="bg-black/40 rounded-xl p-4 font-mono text-[10px] border border-white/5 space-y-2">
                 <div className="flex items-center gap-2">
                    <Terminal className="w-3 h-3 text-[var(--status-success)]" />
                    <span className="text-gray-400">mlops deploy --model customer_churn</span>
                 </div>
                 <div className="text-gray-500 pl-5">
                    &gt; Bundling assets...<br/>
                    &gt; Push to registry: v2.4.0<br/>
                    &gt; Deployment successful.
                 </div>
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );
}
