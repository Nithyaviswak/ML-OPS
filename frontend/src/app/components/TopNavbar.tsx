import React, { useState } from 'react';
import { Search, Bell, User, Boxes } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export function TopNavbar() {
  const [notifications] = useState(3);

  return (
    <header className="sticky top-0 z-30 px-6 py-4">
      <div className="flex items-center justify-between gap-6 max-w-7xl mx-auto glass-pill px-6 py-4 border-white/5 bg-black/5 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--ai-blue)] to-[var(--ai-purple)] flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Boxes className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">NITHYANANDACHARI R</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black opacity-60">MLOps Dashboard</p>
          </div>
        </div>
        
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-white" />
            <input
              type="text"
              placeholder="Search experiments..."
              className="w-full pl-11 pr-4 py-2.5 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:ring-1 focus:ring-white/20 focus:bg-white/10 transition-all text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <ThemeToggle />
          
          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <button className="relative p-2.5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
              <Bell className="w-4 h-4 text-foreground/80" />
              {notifications > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </button>

            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all overflow-hidden">
                <User className="w-5 h-5 text-white/80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}