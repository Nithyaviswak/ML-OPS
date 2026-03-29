import React from 'react';
import { NavLink } from 'react-router';
import { 
  LayoutDashboard, 
  FlaskConical, 
  Boxes, 
  Activity, 
  Rocket 
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/experiments', label: 'Experiments', icon: FlaskConical },
  { path: '/models', label: 'Models', icon: Boxes },
  { path: '/monitoring', label: 'Monitoring', icon: Activity },
  { path: '/deployments', label: 'Deployments', icon: Rocket },
];

export function Sidebar() {
  return (
    <aside className="w-64 h-screen sticky top-0 glass-card rounded-none border-r border-border/50 p-6 flex flex-col">
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--ai-blue)] to-[var(--ai-purple)] flex items-center justify-center shadow-lg">
            <Boxes className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">MLOps Hub</h1>
            <p className="text-xs text-muted-foreground">v2.1.0</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] text-white shadow-lg'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-border">
        <div className="text-xs text-muted-foreground">
          <p>© 2026 MLOps Hub</p>
          <p className="mt-1">Production Ready</p>
        </div>
      </div>
    </aside>
  );
}