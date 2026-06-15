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

export function FloatingGlassNav() {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 p-1.5 glass-pill bg-black/30 backdrop-blur-2xl border border-white/10 shadow-2xl">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 text-sm font-medium ${
              isActive
                ? 'bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.25)] scale-105'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <item.icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-black' : ''}`} />
              <span className={`transition-all duration-300 ${isActive ? 'max-w-24 opacity-100' : 'max-w-0 opacity-0 overflow-hidden md:max-w-24 md:opacity-100'}`}>
                {item.label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

