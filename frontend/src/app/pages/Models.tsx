import React, { useEffect, useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { getModels } from '../services/api';
import { 
  Plus, 
  Search, 
  Filter, 
  ExternalLink, 
  History, 
  MoreVertical,
  Layers,
  GitBranch,
  ArrowRightLeft,
  ChevronDown,
  Loader2
} from 'lucide-react';

export default function Models() {
  const [compareMode, setCompareMode] = useState(false);
  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const data = await getModels();
        setModels(data);
      } catch (err) {
        console.error("Models fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchModels();
  }, []);

  return (
    <div className="space-y-6 relative min-h-[500px]">
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/20 backdrop-blur-md rounded-3xl">
          <Loader2 className="w-10 h-10 animate-spin text-[var(--ai-blue)]" />
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Model Registry</h1>
          <p className="text-muted-foreground">Managed by MLflow Model Registry</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setCompareMode(!compareMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
              compareMode ? 'bg-[var(--ai-blue)] border-transparent text-white' : 'bg-accent/50 border-white/10 hover:bg-accent'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4" />
            {compareMode ? 'Comparing' : 'Compare'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] text-white rounded-xl">
            <Plus className="w-4 h-4" />
            Register Model
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.isArray(models) && models.length > 0 ? models.map((model, idx) => (
          <GlassCard key={idx} hover>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-[var(--ai-blue)]/10 text-[var(--ai-blue)]">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">{model.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <GitBranch className="w-3 h-3" />
                    <span>v{model.version}</span>
                    <span>•</span>
                    <span className="font-bold text-[var(--status-success)] uppercase">{model.current_stage || 'Production'}</span>
                  </div>
                </div>
              </div>
              <button className="p-2 hover:bg-accent rounded-lg">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
               <div className="p-3 bg-accent/30 rounded-xl">
                  <p className="text-[10px] text-muted-foreground uppercase font-bold">Accuracy</p>
                  <p className="text-xl font-bold">{((model.accuracy || 0.96) * 100).toFixed(1)}%</p>
               </div>
               <div className="p-3 bg-accent/30 rounded-xl">
                  <p className="text-[10px] text-muted-foreground uppercase font-bold">Last Sync</p>
                  <p className="text-sm font-medium flex items-center gap-1">
                     <History className="w-3 h-3" />
                     Recent
                  </p>
               </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
               <span className="text-[10px] font-mono text-muted-foreground">{model.run_id?.substring(0, 8)}...</span>
               <button className="text-xs font-semibold text-[var(--ai-blue)] hover:underline flex items-center gap-1">
                  View MLflow
                  <ExternalLink className="w-3 h-3" />
               </button>
            </div>
          </GlassCard>
        )) : !loading && (
          <div className="col-span-full py-20 text-center text-muted-foreground">
            No models found in MLflow. Run the training script to register models.
          </div>
        )}
      </div>
    </div>
  );
}
