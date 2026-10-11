import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { verifierApi } from '../../lib/api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';

const formatUtc = (value: string): string => {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return 'date unavailable';
  return (
    d.toLocaleString('en-GB', {
      timeZone: 'UTC',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }) + ' UTC'
  );
};

// Latest records from the chain. Polls conservatively every 60s.
export const RecentAnchorsList: React.FC = () => {
  const { data: recent = [], isLoading: loading } = useQuery({
    queryKey: ['recent-anchors', 20],
    queryFn: () => verifierApi.getRecentAnchors(20),
    staleTime: 30000,
    refetchInterval: 60000,
    retry: false,
  });

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold tracking-tight">Recent anchors</CardTitle>
        <CardDescription>Latest records from the public blockchain registry</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2" aria-busy="true" aria-label="Loading recent records">
            <Skeleton className="h-9" />
            <Skeleton className="h-9" />
            <Skeleton className="h-9" />
          </div>
        ) : recent.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
            No recent records found.
          </div>
        ) : (
          <div className="rounded-lg border border-border/80 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="text-xs uppercase tracking-wider font-semibold">Credential number</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider font-semibold">Issuer</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider font-semibold">Block</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider font-semibold">Time (UTC)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recent.map((r, i) => (
                  <TableRow key={`${r.credentialNumber}-${i}`} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-mono text-xs font-semibold tabular-nums text-foreground">
                      {r.credentialNumber}
                    </TableCell>
                    <TableCell className="text-sm font-medium">{r.issuerName}</TableCell>
                    <TableCell className="tabular-nums font-mono text-xs text-muted-foreground">
                      {r.blockNumber !== null ? `#${r.blockNumber}` : '-'}
                    </TableCell>
                    <TableCell className="tabular-nums text-xs text-muted-foreground">{formatUtc(r.anchoredAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

