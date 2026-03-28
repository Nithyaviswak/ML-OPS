import React from 'react';
import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';

export function Layout() {
  return (
    <div className="flex min-h-screen bg-background relative">
      {/* Gradient background for visual depth */}
      <div className="fixed inset-0 bg-gradient-to-br from-[var(--ai-blue)]/5 via-transparent to-[var(--ai-purple)]/5 pointer-events-none" />
      
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>
      
      <div className="flex-1 flex flex-col relative z-10">
        <TopNavbar />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}