import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Blocks,
  Eye,
  Search,
  Clock,
  Building2,
  Copy,
  Check,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { verifierApi } from '../../lib/api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { TransactionDetailModal } from './TransactionDetailModal';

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

// Latest records from the chain with real-time filter and transaction inspector modal.
export const RecentAnchorsList: React.FC = () => {
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedCredential, setSelectedCredential] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { data: recent = [], isLoading: loading } = useQuery({
    queryKey: ['recent-anchors', 20],
    queryFn: () => verifierApi.getRecentAnchors(20),
    staleTime: 30000,
    refetchInterval: 60000,
    retry: false,
  });

  const filtered = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return recent;
    return recent.filter(
      (r) =>
        r.credentialNumber.toLowerCase().includes(q) ||
        r.issuerName.toLowerCase().includes(q) ||
        (r.blockNumber !== null && String(r.blockNumber).includes(q))
    );
  }, [recent, filterQuery]);

  const copyCredentialId = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <>
      <Card className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 backdrop-blur-md shadow-xs">
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
          aria-hidden="true"
        />
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-base sm:text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
                <Blocks className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Recent Immutable Anchors</span>
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground mt-0.5">
                Live cryptographic transaction feed recorded on the distributed Ethereum ledger.
              </CardDescription>
            </div>

            {/* Quick in-table search filter */}
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                type="text"
                placeholder="Filter by ID, issuer, block..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="h-9 pl-9 pr-3 text-xs rounded-lg bg-background/80"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="space-y-2" aria-busy="true" aria-label="Loading recent records">
              <Skeleton className="h-10 w-full rounded-lg" />
              <Skeleton className="h-10 w-full rounded-lg" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ) : recent.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/80 p-8 text-center text-sm text-muted-foreground">
              No recent blockchain records found.
            </div>
          ) : (
            <div className="rounded-xl border border-border/80 overflow-hidden bg-background/50">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/40 hover:bg-muted/40">
                    <TableHead className="text-xs uppercase tracking-wider font-semibold">Credential Number</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider font-semibold">Issuer</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider font-semibold">Block Height</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider font-semibold">Timestamp (UTC)</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider font-semibold text-right">Audit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-6 text-xs text-muted-foreground">
                        No records match &quot;{filterQuery}&quot;
                      </TableCell>
                    </TableRow>
                  ) : (
                    filtered.map((r, i) => (
                      <TableRow
                        key={`${r.credentialNumber}-${i}`}
                        onClick={() => setSelectedCredential(r.credentialNumber)}
                        className="group hover:bg-muted/50 cursor-pointer transition-colors"
                      >
                        <TableCell className="font-mono text-xs font-semibold tabular-nums text-foreground">
                          <div className="inline-flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md bg-muted/80 border border-border/80 text-foreground">
                              {r.credentialNumber}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => copyCredentialId(e, r.credentialNumber)}
                              title="Copy credential ID"
                              className="text-muted-foreground hover:text-foreground p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              {copiedId === r.credentialNumber ? (
                                <Check className="w-3 h-3 text-status-verified" aria-hidden="true" />
                              ) : (
                                <Copy className="w-3 h-3" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </TableCell>

                        <TableCell className="text-xs font-medium">
                          <div className="flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                            <span className="text-foreground">{r.issuerName}</span>
                          </div>
                        </TableCell>

                        <TableCell className="tabular-nums font-mono text-xs text-muted-foreground">
                          {r.blockNumber !== null ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500/10 text-sky-500 border border-sky-500/20 font-semibold">
                              <Blocks className="w-3 h-3" aria-hidden="true" />
                              #{r.blockNumber}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>

                        <TableCell className="tabular-nums text-xs text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3 h-3 text-muted-foreground shrink-0" aria-hidden="true" />
                            <span>{formatUtc(r.anchoredAt)}</span>
                          </div>
                        </TableCell>

                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCredential(r.credentialNumber);
                            }}
                            className="h-7 px-2 text-xs font-medium gap-1 text-primary hover:text-primary hover:bg-primary/10"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Inspect</span>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Transaction & Cryptographic Proof Inspector Modal */}
      <TransactionDetailModal
        credentialNumber={selectedCredential}
        isOpen={!!selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
    </>
  );
};
