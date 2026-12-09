import { Database, ShieldCheck, Binary } from 'lucide-react';
import { ChainStatusCard } from '../components/verifier/ChainStatusCard';
import { AnchorLookupSection } from '../components/verifier/AnchorLookupSection';
import { RecentAnchorsList } from '../components/verifier/RecentAnchorsList';

// Public chain record: Etherscan/Linear-grade distributed ledger explorer.
export const ChainPage: React.FC = () => {
  return (
    <div className="relative isolate overflow-hidden min-h-[calc(100dvh-4rem)]">
      {/* Ambient radial mesh glow */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl"
        aria-hidden="true"
      >
        <div className="aspect-[1108/632] w-[68rem] flex-none bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-primary/20 opacity-35 dark:opacity-25" />
      </div>

      {/* Modern micro-grid canvas overlay with radial fade */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,white_15%,transparent_75%)] bg-[linear-gradient(to_right,hsl(var(--border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.35)_1px,transparent_1px)] bg-[size:32px_32px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl space-y-6 sm:space-y-10 py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
        {/* Explorer Header */}
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-xs">
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            aria-hidden="true"
          />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-primary bg-primary/10 border border-primary/20">
                <Database className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Immutable Distributed Ledger</span>
                <span className="text-border" aria-hidden="true">·</span>
                <span className="text-muted-foreground font-normal">EVM Calldata Caliber</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-foreground">
                Chain Record & Ledger Explorer
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Every certificate issued in SSDCVE is anchored directly onto an Ethereum-compatible
                blockchain via cryptographic calldata transactions. Inspect live block heights,
                verify transaction inputs, and audit hash immutability in real time.
              </p>
            </div>

            {/* Quick Architecture Proof Pills */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2 text-xs shrink-0">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted/40 border border-border/60">
                <ShieldCheck className="w-4 h-4 text-status-verified shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">100% Tamper Evident</p>
                  <p className="text-[11px] text-muted-foreground">Permanent on-chain logs</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted/40 border border-border/60">
                <Binary className="w-4 h-4 text-sky-500 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">Direct Calldata Anchors</p>
                  <p className="text-[11px] text-muted-foreground">0-value tx with SHA-256 in data</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Network & Ledger KPI Stats */}
        <ChainStatusCard />

        {/* Cryptographic Record Lookup */}
        <AnchorLookupSection />

        {/* Live Recent Anchors Stream & Transaction Inspector */}
        <RecentAnchorsList />
      </div>
    </div>
  );
};
