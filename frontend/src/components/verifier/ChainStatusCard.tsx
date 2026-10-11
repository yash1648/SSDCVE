import React from 'react';
import { Database } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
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
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Database className="h-4 w-4 text-primary" aria-hidden="true" />
          Chain status
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="grid gap-3 sm:grid-cols-3" aria-busy="true" aria-label="Loading chain status">
            <Skeleton className="h-20" />
            <Skeleton className="h-20" />
            <Skeleton className="h-20" />
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border/80 bg-muted/20 p-3.5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Chain ID</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-foreground">
                {status ? status.chainId : '-'}
              </p>
            </div>
            <div className="rounded-lg border border-border/80 bg-muted/20 p-3.5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Latest block</p>
              <p className="mt-1 text-xl font-semibold tabular-nums font-mono text-foreground">
                {status?.latestBlock !== null && status?.latestBlock !== undefined ? `#${status.latestBlock}` : '-'}
              </p>
            </div>
            <div className="rounded-lg border border-border/80 bg-muted/20 p-3.5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Anchored count</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-foreground">
                {status?.anchoredCount ?? '-'}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

