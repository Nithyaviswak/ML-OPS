import React, { useState, useRef, useEffect } from 'react';
import { Search, Calendar, Filter, ChevronDown, Check, Plus } from 'lucide-react';

const MODELS = ['XGBoost-v2', 'LightGBM-v1', 'RandomForest-Pro', 'NeuralNet-Res'];
const TIME_RANGES = ['Last 24 Hours', 'Last 7 Days', 'Last 30 Days', 'All Time'];

export function FilterBar() {
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);
  const [selectedTime, setSelectedTime] = useState(TIME_RANGES[1]);
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [isTimeOpen, setIsTimeOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const modelRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (modelRef.current && !modelRef.current.contains(event.target as Node)) setIsModelOpen(false);
      if (timeRef.current && !timeRef.current.contains(event.target as Node)) setIsTimeOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCreateExperiment = () => {
    setIsCreating(true);
    setTimeout(() => {
      setIsCreating(false);
      alert("New experiment 'Exp_" + Math.floor(Math.random() * 1000) + "' initialized!");
    }, 1500);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 mb-6 bg-accent/10 backdrop-blur-md rounded-2xl border border-white/5 ring-1 ring-white/10 z-20">
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <div className="relative group flex-1 sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-[var(--ai-blue)]" />
          <input 
            type="text" 
            placeholder="Search experiments, models..." 
            className="w-full bg-background/50 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ai-blue)]/50 transition-all"
          />
        </div>
        
        {/* Model Selector */}
        <div className="relative" ref={modelRef}>
          <div 
            onClick={() => setIsModelOpen(!isModelOpen)}
            className="flex items-center gap-2 px-3 py-2 bg-background/50 border border-white/10 rounded-xl cursor-pointer hover:bg-background/80 transition-colors"
          >
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">Model: {selectedModel}</span>
            <ChevronDown className={`w-3 h-3 text-muted-foreground transition-transform ${isModelOpen ? 'rotate-180' : ''}`} />
          </div>
          
          {isModelOpen && (
            <div className="absolute top-full left-0 mt-2 w-48 glass-card border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 z-30">
              {MODELS.map(model => (
                <div 
                  key={model}
                  onClick={() => { setSelectedModel(model); setIsModelOpen(false); }}
                  className="px-4 py-2 hover:bg-[var(--ai-blue)]/20 cursor-pointer flex items-center justify-between text-sm transition-colors"
                >
                  {model}
                  {selectedModel === model && <Check className="w-4 h-4 text-[var(--ai-blue)]" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        {/* Time Selector */}
        <div className="relative" ref={timeRef}>
          <div 
            onClick={() => setIsTimeOpen(!isTimeOpen)}
            className="flex items-center gap-2 px-3 py-2 bg-background/50 border border-white/10 rounded-xl cursor-pointer hover:bg-background/80 transition-colors"
          >
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">{selectedTime}</span>
            <ChevronDown className={`w-3 h-3 text-muted-foreground transition-transform ${isTimeOpen ? 'rotate-180' : ''}`} />
          </div>

          {isTimeOpen && (
            <div className="absolute top-full right-0 mt-2 w-48 glass-card border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 z-30">
              {TIME_RANGES.map(time => (
                <div 
                  key={time}
                  onClick={() => { setSelectedTime(time); setIsTimeOpen(false); }}
                  className="px-4 py-2 hover:bg-[var(--ai-blue)]/20 cursor-pointer flex items-center justify-between text-sm transition-colors"
                >
                  {time}
                  {selectedTime === time && <Check className="w-4 h-4 text-[var(--ai-blue)]" />}
                </div>
              ))}
            </div>
          )}
        </div>
        
        <button 
          onClick={handleCreateExperiment}
          disabled={isCreating}
          className="px-4 py-2 bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] text-white text-sm font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
        >
          {isCreating ? <Plus className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          {isCreating ? "Initializing..." : "New Experiment"}
        </button>
      </div>
    </div>
  );
}
