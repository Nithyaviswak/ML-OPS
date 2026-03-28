import { Search, Bell, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { GlassCard } from './GlassCard';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-64 right-0 z-50 h-20">
      <GlassCard className="m-4 flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex items-center flex-1 max-w-xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search models, experiments, deployments..."
              className="w-full pl-11 pr-4 py-2.5 bg-white/50 dark:bg-black/20 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[var(--ai-blue)]/50 transition-all"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="relative p-2.5 rounded-xl hover:bg-white/50 dark:hover:bg-white/5 transition-all">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl hover:bg-white/50 dark:hover:bg-white/5 transition-all"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>

          {/* Profile */}
          <button className="flex items-center gap-3 pl-3 pr-4 py-2 rounded-xl hover:bg-white/50 dark:hover:bg-white/5 transition-all">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
            <div className="text-left hidden xl:block">
              <p className="text-sm font-medium">ML Engineer</p>
              <p className="text-xs text-muted-foreground">Admin</p>
            </div>
          </button>
        </div>
      </GlassCard>
    </header>
  );
}
