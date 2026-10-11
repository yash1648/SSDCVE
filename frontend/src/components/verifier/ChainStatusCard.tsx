import React from 'react';
import { Database, Blocks, ShieldCheck, Binary, Cpu } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { verifierApi } from '../../lib/api';

// Live chain numbers. Polls conservatively every 60s to respect rate limits.
export const ChainStatusCard: React.FC = () => {
  const { data: status, isLoading: loading } = useQuery({
    queryKey: ['chain-status'],
    queryFn: verifierApi.getChainStatus,
    staleTime: 30000,
    refetchInterval: 60000,
    retry: false,
  });

  return (
    <Card className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 backdrop-blur-md shadow-xs">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden="true"
      />
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg font-bold text-foreground">
              <Database className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
              <span>Immutable Ledger Status</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground">
              Ethereum-compatible distributed blockchain ledger node state.
            </CardDescription>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-status-verified/10 text-status-verified border border-status-verified/30 text-xs font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Ledger Active & Mining</span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true" aria-label="Loading chain status">
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {/* Chain ID */}
            <div className="relative overflow-hidden rounded-xl border border-border/80 bg-muted/30 p-4 transition-all hover:border-primary/40 hover:bg-muted/40">
              <div
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-sky-500/50 to-transparent"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium uppercase tracking-wider">Network</span>
                <Cpu className="w-4 h-4 text-sky-500" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums font-mono text-foreground">
                {status ? `#${status.chainId}` : '-'}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">EVM Anvil Devnet</p>
            </div>

            {/* Latest Block */}
            <div className="relative overflow-hidden rounded-xl border border-border/80 bg-muted/30 p-4 transition-all hover:border-primary/40 hover:bg-muted/40">
              <div
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium uppercase tracking-wider">Block Height</span>
                <Blocks className="w-4 h-4 text-indigo-500" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums font-mono text-foreground">
                {status?.latestBlock !== null && status?.latestBlock !== undefined ? `#${status.latestBlock}` : '-'}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">Latest mined block</p>
            </div>

            {/* Anchored count */}
            <div className="relative overflow-hidden rounded-xl border border-border/80 bg-muted/30 p-4 transition-all hover:border-primary/40 hover:bg-muted/40">
              <div
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-status-verified/50 to-transparent"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium uppercase tracking-wider">Total Anchored</span>
                <ShieldCheck className="w-4 h-4 text-status-verified" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums text-foreground">
                {status?.anchoredCount ?? '-'}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">100% on-chain records</p>
            </div>

            {/* Proof Protocol */}
            <div className="relative overflow-hidden rounded-xl border border-border/80 bg-muted/30 p-4 transition-all hover:border-primary/40 hover:bg-muted/40">
              <div
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium uppercase tracking-wider">Proof Protocol</span>
                <Binary className="w-4 h-4 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-bold text-foreground">
                EVM Calldata
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">0x + SHA-256 in data</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
