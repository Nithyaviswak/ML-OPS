import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  title?: string;
}

export function GlassCard({ children, className = '', hover = false, title }: GlassCardProps) {
  return (
    <div className={`
      relative overflow-hidden
      bg-white/[0.03] backdrop-blur-xl
      border border-white/10 rounded-3xl
      p-6 shadow-2xl
      transition-all duration-300
      ${hover ? 'hover:bg-white/[0.06] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]' : ''}
      ${className}
    `}>
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      {children}
    </div>
  );
}
