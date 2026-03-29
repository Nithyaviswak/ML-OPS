import React from 'react';
import { Outlet } from 'react-router';
import { FloatingGlassNav } from './FloatingGlassNav';
import { TopNavbar } from './TopNavbar';

export function Layout() {
  return (
    <div className="flex h-screen bg-background relative overflow-hidden text-foreground antialiased font-sans">
      {/* Premium Glow Backgrounds */}
      <div className="bg-glow bg-[var(--ai-blue)] -top-48 -left-48 animate-pulse shadow-[0_0_200px_var(--ai-blue)] blur-[150px] opacity-40" />
      <div className="bg-glow bg-[var(--ai-purple)] -bottom-48 -right-48 animate-pulse delay-1000 shadow-[0_0_200px_var(--ai-purple)] blur-[150px] opacity-40" />
      <div className="bg-glow bg-[var(--status-success)] bottom-[-100px] left-1/2 -translate-x-1/2 opacity-[0.1] w-[800px] h-[400px] blur-[150px]" />
      
      <div className="flex-1 flex flex-col relative z-20 min-w-0">
        <TopNavbar />
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden overflow-y-auto scrollbar-glass pb-32">
          <Outlet />
        </main>
      </div>

      {/* Floating Navigation Bar */}
      <FloatingGlassNav />
    </div>
  );
}