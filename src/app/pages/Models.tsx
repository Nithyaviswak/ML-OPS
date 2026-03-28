import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { Package, GitBranch, CheckCircle2, Clock, AlertCircle, ArrowUpRight } from 'lucide-react';

const models = [
  {
    id: 'model-001',
    name: 'Customer Churn Predictor',
    versions: [
      { version: 'v3.2.1', status: 'production', accuracy: 0.971, deployed: '2024-03-20', traffic: 45 },
      { version: 'v3.2.0', status: 'staging', accuracy: 0.968, deployed: '2024-03-15', traffic: 10 },
      { version: 'v3.1.5', status: 'archived', accuracy: 0.963, deployed: '2024-03-01', traffic: 0 },
    ],
    description: 'Predicts customer churn probability using ensemble methods',
    framework: 'XGBoost',
    size: '125 MB',
  },
  {
    id: 'model-002',
    name: 'Product Recommendation Engine',
    versions: [
      { version: 'v2.5.0', status: 'production', accuracy: 0.948, deployed: '2024-03-18', traffic: 35 },
      { version: 'v2.4.3', status: 'staging', accuracy: 0.952, deployed: '2024-03-25', traffic: 15 },
      { version: 'v2.4.0', status: 'archived', accuracy: 0.941, deployed: '2024-02-28', traffic: 0 },
    ],
    description: 'Collaborative filtering for personalized recommendations',
    framework: 'TensorFlow',
    size: '342 MB',
  },
  {
    id: 'model-003',
    name: 'Fraud Detection System',
    versions: [
      { version: 'v4.1.2', status: 'production', accuracy: 0.989, deployed: '2024-03-22', traffic: 20 },
      { version: 'v4.1.1', status: 'archived', accuracy: 0.985, deployed: '2024-03-10', traffic: 0 },
      { version: 'v4.0.8', status: 'archived', accuracy: 0.982, deployed: '2024-02-25', traffic: 0 },
    ],
    description: 'Real-time fraud detection using neural networks',
    framework: 'PyTorch',
    size: '218 MB',
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'production':
      return 'bg-[var(--status-success)]/20 text-[var(--status-success)]';
    case 'staging':
      return 'bg-[var(--status-warning)]/20 text-[var(--status-warning)]';
    case 'archived':
      return 'bg-muted text-muted-foreground';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'production':
      return <CheckCircle2 className="w-4 h-4" />;
    case 'staging':
      return <Clock className="w-4 h-4" />;
    case 'archived':
      return <AlertCircle className="w-4 h-4" />;
    default:
      return null;
  }
};

export default function Models() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Models</h1>
          <p className="text-muted-foreground">Manage your model versions and deployments</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] text-white hover:scale-105 transition-transform">
          <Package className="w-4 h-4" />
          Register Model
        </button>
      </div>

      {/* Models Grid */}
      <div className="space-y-6">
        {models.map((model) => (
          <GlassCard key={model.id}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--ai-blue)] to-[var(--ai-purple)]">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">{model.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{model.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">
                      Framework: <span className="text-foreground font-medium">{model.framework}</span>
                    </span>
                    <span className="text-muted-foreground">
                      Size: <span className="text-foreground font-medium">{model.size}</span>
                    </span>
                    <span className="text-muted-foreground">
                      ID: <span className="text-foreground font-medium">{model.id}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Versions */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <GitBranch className="w-4 h-4" />
                Versions
              </h4>
              <div className="space-y-3">
                {model.versions.map((version, idx) => (
                  <div
                    key={version.version}
                    className="p-4 bg-accent/30 rounded-xl hover:bg-accent/50 transition-colors"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                      <div className="md:col-span-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-semibold">{version.version}</span>
                          <span className={`text-xs px-2 py-1 rounded-full capitalize flex items-center gap-1 ${getStatusColor(version.status)}`}>
                            {getStatusIcon(version.status)}
                            {version.status}
                          </span>
                        </div>
                      </div>
                      
                      <div className="md:col-span-1">
                        <p className="text-sm text-muted-foreground">Accuracy</p>
                        <p className="font-semibold">{(version.accuracy * 100).toFixed(1)}%</p>
                      </div>
                      
                      <div className="md:col-span-1">
                        <p className="text-sm text-muted-foreground">Traffic</p>
                        <p className="font-semibold">{version.traffic}%</p>
                      </div>
                      
                      <div className="md:col-span-1">
                        <p className="text-sm text-muted-foreground">Deployed</p>
                        <p className="font-semibold">{version.deployed}</p>
                      </div>
                      
                      <div className="md:col-span-1 flex items-center justify-end gap-2">
                        {version.status === 'staging' && (
                          <button className="px-3 py-1.5 text-sm rounded-lg bg-[var(--status-success)]/20 text-[var(--status-success)] hover:bg-[var(--status-success)]/30 transition-colors">
                            Promote
                          </button>
                        )}
                        {version.status === 'production' && (
                          <button className="p-1.5 rounded-lg hover:bg-accent transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                    
                    {/* Traffic Distribution Bar */}
                    {version.traffic > 0 && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                          <span>Traffic Distribution</span>
                          <span>{version.traffic}%</span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)]"
                            style={{ width: `${version.traffic}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard hover>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Models</p>
            <p className="text-3xl font-semibold">3</p>
          </div>
        </GlassCard>
        <GlassCard hover>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">In Production</p>
            <p className="text-3xl font-semibold text-[var(--status-success)]">3</p>
          </div>
        </GlassCard>
        <GlassCard hover>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">In Staging</p>
            <p className="text-3xl font-semibold text-[var(--status-warning)]">2</p>
          </div>
        </GlassCard>
        <GlassCard hover>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Avg Accuracy</p>
            <p className="text-3xl font-semibold">96.9%</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
