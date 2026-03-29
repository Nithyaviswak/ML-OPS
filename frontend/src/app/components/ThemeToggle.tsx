import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div 
      className="flex items-center gap-3 px-4 py-2 rounded-full cursor-pointer transition-all duration-300"
      style={{
        background: 'var(--neu-bg)',
        boxShadow: 'var(--neu-inset-shadow)',
      }}
      onClick={toggleTheme}
    >
      <span className={`text-[10px] font-bold uppercase tracking-wider transition-opacity duration-300 ${theme === 'light' ? 'opacity-100 text-muted-foreground' : 'opacity-40'}`}>
        Light Mode
      </span>
      
      <div 
        className="relative w-14 h-7 rounded-full transition-all duration-500"
        style={{
          boxShadow: 'var(--neu-inset-shadow)',
        }}
      >
        <div 
          className="absolute top-1 left-1 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg"
          style={{
            transform: theme === 'light' ? 'translateX(0)' : 'translateX(28px)',
            background: 'var(--neu-bg)',
            boxShadow: 'var(--neu-outset-shadow)',
          }}
        >
          {theme === 'light' ? (
            <Sun className="w-3 h-3 text-orange-400" />
          ) : (
            <Moon className="w-3 h-3 text-blue-400" />
          )}
        </div>
      </div>

      <span className={`text-[10px] font-bold uppercase tracking-wider transition-opacity duration-300 ${theme === 'dark' ? 'opacity-100 text-muted-foreground' : 'opacity-40'}`}>
        Dark Mode
      </span>
    </div>
  );
}
