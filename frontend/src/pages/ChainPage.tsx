import React from 'react';
import { Database } from 'lucide-react';
import { ChainStatusCard } from '../components/verifier/ChainStatusCard';
import { AnchorLookupSection } from '../components/verifier/AnchorLookupSection';
import { RecentAnchorsList } from '../components/verifier/RecentAnchorsList';

// Public chain record: header plus the three chain sections.
// All data loads inside the sections on mount; no polling.
export const ChainPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl space-y-8 py-10 px-4 sm:px-6">
      <div className="border-b border-border/70 pb-6">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-primary bg-primary/10 border border-primary/20 mb-2">
          <Database className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Immutable Ledger</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-foreground">
          Chain record
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Every certificate recorded here, with its reference number, block index, and timestamp.
        </p>
      </div>

      <ChainStatusCard />
      <AnchorLookupSection />
      <RecentAnchorsList />
    </div>
  );
};
