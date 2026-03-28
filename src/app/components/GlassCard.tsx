import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = false }: GlassCardProps) {
  return (
    <div
      className={`glass-card rounded-2xl p-6 ${
        hover ? 'hover:scale-[1.02] transition-transform duration-300' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
