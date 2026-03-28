import React, { useState } from 'react';
import { Search, Bell, User } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';

export function TopNavbar() {
  const [notifications] = useState(3);

  return (
    <header className="sticky top-0 z-10 glass-card border-b border-border/50 px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        <MobileMenu />
        
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search experiments, models, metrics..."
              className="w-full pl-10 pr-4 py-2 bg-accent/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--ai-blue)] transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          
          <button className="relative p-2 rounded-xl glass-card hover:scale-105 transition-transform">
            <Bell className="w-5 h-5 text-foreground" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--status-error)] text-white text-xs rounded-full flex items-center justify-center">
                {notifications}
              </span>
            )}
          </button>

          <div className="hidden md:flex items-center gap-3 p-2 pl-3 rounded-xl glass-card hover:scale-105 transition-transform cursor-pointer">
            <div className="text-right">
              <p className="text-sm font-medium">Alex Chen</p>
              <p className="text-xs text-muted-foreground">ML Engineer</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--ai-blue)] to-[var(--ai-purple)] flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}