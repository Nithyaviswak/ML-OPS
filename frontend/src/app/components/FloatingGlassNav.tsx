import React from 'react';
import { NavLink } from 'react-router';
import { 
  Home, 
  History, 
  User, 
  Settings,
  LayoutDashboard,
  FlaskConical,
  Activity,
  Boxes
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: LayoutDashboard },
  { path: '/experiments', label: 'History', icon: FlaskConical },
  { path: '/monitoring', label: 'Monitoring', icon: Activity },
  { path: '/models', label: 'Settings', icon: Boxes },
];

export function FloatingGlassNav() {
  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-2 glass-pill bg-black/20 backdrop-blur-xl border border-white/10 shadow-2xl">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) =>
            `flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
              isActive
                ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`
          }
        >
          <item.icon className="w-5 h-5" />
          <span className="text-sm font-medium">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
