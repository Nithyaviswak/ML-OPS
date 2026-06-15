import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  title?: string;
  action?: React.ReactNode;
}

export function GlassCard({ children, className = '', hover = false, title, action }: GlassCardProps) {
  return (
    <div className={`
      relative overflow-hidden
      dark:bg-white/[0.04] bg-white/60
      backdrop-blur-xl
      dark:border-white/10 border-black/[0.06]
      border rounded-3xl
      p-6 shadow-xl dark:shadow-2xl
      transition-all duration-300
      ${hover ? 'hover:dark:bg-white/[0.07] hover:bg-white/80 hover:scale-[1.01] hover:shadow-2xl cursor-pointer' : ''}
      ${className}
    `}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          {title && <h3 className="text-base font-semibold">{title}</h3>}
          {action && <div className="flex-shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
