import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/GlassCard';
import { MetricsChart } from '../components/MetricsChart';
import { 
  Server, 
  Zap, 
  ShieldCheck, 
  Terminal, 
  Activity,
  ExternalLink,
  RefreshCcw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  TrendingUp,
  Copy,
  Check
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
  { name: 'Predict (Prod)', url: '/api/predict', method: 'POST', status: 'healthy', latency: '42ms', uptime: '99.9%', rps: 124 },
  { name: 'Drift Monitor', url: '/api/drift', method: 'GET', status: 'healthy', latency: '12ms', uptime: '100%', rps: 8 },
  { name: 'Retrain Hook', url: '/api/train/trigger', method: 'POST', status: 'degraded', latency: '245ms', uptime: '98.5%', rps: 0.1 },
];

const cliLines = [
  { prefix: '$', text: 'mlops deploy --model HeartDiseaseClassifier --stage production', color: 'text-green-400' },
  { prefix: '>', text: 'Bundling model artifacts...', color: 'text-gray-400' },
  { prefix: '>', text: 'Pushing to registry: v3.0.0', color: 'text-gray-400' },
  { prefix: '>', text: 'Health check: ✓ passed', color: 'text-green-400' },
  { prefix: '>', text: 'Traffic shifted: 100% → Production', color: 'text-blue-400' },
  { prefix: '✓', text: 'Deployment successful in 8.4s', color: 'text-green-300' },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button onClick={handleCopy} className="p-1 rounded hover:bg-white/10 transition-colors">
      {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3 text-gray-500" />}
    </button>
  );
}

export default function Deployments() {
  const [totalRequests, setTotalRequests] = useState(847293);
  const [showCliCursor, setShowCliCursor] = useState(true);

  // Simulate live request counter
  useEffect(() => {
    const t = setInterval(() => {
      setTotalRequests(n => n + Math.floor(Math.random() * 5) + 1);
    }, 1200);
    return () => clearInterval(t);
  }, []);

  // CLI cursor blink
  useEffect(() => {
    const t = setInterval(() => setShowCliCursor(b => !b), 600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Live Deployments</h1>
          <p className="text-muted-foreground text-sm">Manage service endpoints and monitor traffic in real-time</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs text-muted-foreground uppercase font-bold">Total Requests</p>
            <p className="text-xl font-bold tabular-nums">{totalRequests.toLocaleString()}</p>
          </div>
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
                <div 
                  key={i} 
                  className="p-4 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] border dark:border-white/5 border-black/5 hover:dark:bg-white/[0.06] hover:bg-black/[0.02] transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl ${ep.status === 'healthy' ? 'bg-[var(--status-success)]/10 text-[var(--status-success)]' : 'bg-[var(--status-warning)]/10 text-[var(--status-warning)]'}`}>
                      {ep.status === 'healthy' ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{ep.name}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${ep.method === 'POST' ? 'bg-[var(--ai-blue)]/20 text-[var(--ai-blue)]' : 'bg-[var(--ai-purple)]/20 text-[var(--ai-purple)]'}`}>
                          {ep.method}
                        </span>
                        <code className="text-xs text-muted-foreground font-mono">{ep.url}</code>
                        <CopyButton text={`curl -X ${ep.method} http://localhost:8000${ep.url}`} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 text-right">
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold">Latency</p>
                      <p className={`text-sm font-bold ${parseFloat(ep.latency) > 100 ? 'text-[var(--status-warning)]' : 'text-foreground'}`}>{ep.latency}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold">Uptime</p>
                      <p className="text-sm font-bold">{ep.uptime}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold">RPS</p>
                      <p className="text-sm font-bold">{ep.rps}</p>
                    </div>
                    <button className="p-2 opacity-0 group-hover:opacity-100 transition-opacity bg-accent/50 rounded-xl text-muted-foreground hover:text-foreground">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <MetricsChart 
            title="Latency Distribution (P50 / P99)"
            data={latencyData}
            type="bar"
            dataKeys={[{ key: 'count', color: 'var(--ai-blue)', name: 'Request Count' }]}
          />
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-5">
          {/* Security Card */}
          <GlassCard className="bg-gradient-to-br from-[var(--ai-blue)]/20 to-[var(--ai-purple)]/20 border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <ShieldCheck className="w-6 h-6 text-white" />
              <h4 className="font-bold text-white">Security & Auth</h4>
            </div>
            <div className="space-y-2 mb-4">
              {[
                'mTLS enabled on all routes',
                'JWT validation active',
                'Rate limiting: 1000 req/min',
                'Region: us-east-1',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-blue-100/70">
                  <div className="w-1 h-1 rounded-full bg-blue-400/60" />
                  {item}
                </div>
              ))}
            </div>
            <button className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl transition-all border border-white/20">
              Manage API Keys
            </button>
          </GlassCard>

          {/* Error Rate */}
          <GlassCard title="Error Rate Tracking">
            <div className="flex items-center justify-center p-5 bg-accent/20 rounded-2xl mb-4">
              <div className="text-center">
                <p className="text-4xl font-bold text-[var(--status-success)]">0.02%</p>
                <p className="text-[10px] text-muted-foreground uppercase font-bold mt-1">HTTP 5xx Errors</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs items-center">
                <span className="text-muted-foreground">Canary Traffic</span>
                <span className="font-semibold text-[var(--ai-blue)]">10%</span>
              </div>
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] rounded-full" style={{ width: '10%' }} />
              </div>
              <div className="flex justify-between text-xs items-center">
                <span className="text-muted-foreground">Stable Traffic</span>
                <span className="font-semibold text-[var(--status-success)]">90%</span>
              </div>
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-[var(--status-success)] rounded-full" style={{ width: '90%' }} />
              </div>
            </div>
          </GlassCard>

          {/* CLI Terminal */}
          <GlassCard title="Deploy CLI">
            <div className="bg-black/50 rounded-2xl p-4 font-mono text-[10px] border border-white/5 space-y-1.5 overflow-x-auto">
              {cliLines.map((line, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Terminal className="w-2.5 h-2.5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className={`${line.color} leading-relaxed`}>
                    <span className="text-gray-600 mr-1">{line.prefix}</span>
                    {line.text}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-2 mt-2">
                <Terminal className="w-2.5 h-2.5 text-green-500 flex-shrink-0" />
                <span className="text-gray-600">$</span>
                <span className={`w-2 h-3.5 bg-green-400 ${showCliCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`} />
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
