import React from 'react';
import { Link } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <GlassCard className="max-w-md text-center">
        <div className="p-3 rounded-xl bg-[var(--status-error)]/20 w-fit mx-auto mb-4">
          <AlertCircle className="w-12 h-12 text-[var(--status-error)]" />
        </div>
        <h1 className="text-3xl font-semibold mb-2">404</h1>
        <p className="text-muted-foreground mb-6">Page not found</p>
        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--ai-blue)] to-[var(--ai-purple)] text-white hover:scale-105 transition-transform"
        >
          Back to Dashboard
        </Link>
      </GlassCard>
    </div>
  );
}
