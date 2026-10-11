import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Check,
  Loader2,
  Blocks,
  ShieldCheck,
  ShieldAlert,
  Binary,
  Cpu,
  Layers,
  Copy,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { HashDisplay } from '../common/HashDisplay';
import { verifierApi } from '../../lib/api';
import type { AnchorLookup } from '../../types/verifier';
import { ResultSeal } from './ResultSeal';

// Lookup by credential number. A miss renders the NOT_FOUND seal, never a bare error line.
export const AnchorLookupSection: React.FC = () => {
  const [credentialNumber, setCredentialNumber] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [anchorData, setAnchorData] = useState<AnchorLookup | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleLookup = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = credentialNumber.trim();
    if (!trimmed) return;

    setIsSearching(true);
    setNotFound(false);
    setAnchorData(null);

    try {
      setAnchorData(await verifierApi.getAnchor(trimmed));
    } catch {
      setNotFound(true);
    } finally {
      setIsSearching(false);
    }
  };

  const copyText = (text: string, field: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div className="space-y-6">
      <Card className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 backdrop-blur-md shadow-xs">
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          aria-hidden="true"
        />
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg font-bold text-foreground">
            <Search className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
            <span>Look up Certificate On-Chain</span>
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Enter a credential reference number to inspect its immutable block index and transaction calldata.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLookup} className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <Input
                value={credentialNumber}
                onChange={(e) => setCredentialNumber(e.target.value)}
                placeholder="e.g. SSD-CVE-2026-EC47D3"
                className="font-mono text-xs sm:text-sm h-11"
                aria-label="Credential number"
              />
            </div>
            <Button
              type="submit"
              disabled={isSearching || !credentialNumber.trim()}
              className="h-11 px-5 font-semibold text-xs gap-1.5 active:scale-[0.985] motion-reduce:active:scale-100"
            >
              {isSearching ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Auditing...</span>
                </>
              ) : (
                <>
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Record</span>
                </>
              )}
            </Button>
          </form>

          {notFound && (
            <div className="mt-5">
              <ResultSeal status="NOT_FOUND" reason="No matching record for this credential number." />
            </div>
          )}
        </CardContent>
      </Card>

      {anchorData && (
        <Card className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/95 backdrop-blur-md shadow-sm">
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-status-verified/60 to-transparent"
            aria-hidden="true"
          />
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/60">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CardTitle className="font-mono text-base sm:text-lg font-bold text-foreground">
                  {anchorData.credentialNumber}
                </CardTitle>
                <button
                  type="button"
                  onClick={() => copyText(anchorData.credentialNumber, 'credNumber')}
                  className="text-muted-foreground hover:text-foreground p-1 rounded transition-colors"
                  title="Copy credential ID"
                >
                  {copiedField === 'credNumber' ? (
                    <Check className="w-3.5 h-3.5 text-status-verified" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
              <CardDescription className="text-xs text-muted-foreground">
                Cryptographic anchor proof recorded on Ethereum Anvil (Chain #{anchorData.chainId})
              </CardDescription>
            </div>

            {anchorData.anchorVerified ? (
              <Badge variant="outline" className="gap-1.5 py-1 px-3 border-status-verified/30 text-status-verified bg-status-verified/10 font-semibold text-xs">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Record matches on-chain
              </Badge>
            ) : (
              <Badge variant="outline" className="gap-1.5 py-1 px-3 border-status-tampered/30 text-status-tampered bg-status-tampered/10 font-semibold text-xs">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                Record differs
              </Badge>
            )}
          </CardHeader>

          <CardContent className="space-y-5 pt-4 text-xs">
            {/* 3 Metric Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-border/70 bg-muted/30 p-3">
                <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Block Height
                </span>
                <p className="text-base font-bold font-mono tabular-nums text-foreground mt-1">
                  {anchorData.blockNumber !== null ? `#${anchorData.blockNumber}` : '-'}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/30 p-3">
                <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-sky-500" aria-hidden="true" />
                  EVM Network
                </span>
                <p className="text-base font-bold font-mono tabular-nums text-foreground mt-1">
                  Chain #{anchorData.chainId}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/30 p-3">
                <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
                  <Blocks className="w-3.5 h-3.5 text-status-verified" aria-hidden="true" />
                  Anchor Standing
                </span>
                <p className="text-base font-bold text-foreground mt-1 text-xs sm:text-sm">
                  {anchorData.anchorVerified ? 'Genuine Match' : 'Unconfirmed'}
                </p>
              </div>
            </div>

            {/* Hashes breakdown */}
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-xl border border-border/80 bg-muted/20 p-3 space-y-1.5">
                <span className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-status-verified" aria-hidden="true" />
                  Certificate Content Hash (SHA-256)
                </span>
                <HashDisplay value={anchorData.contentHash} truncateLength={10} />
              </div>

              <div className="rounded-xl border border-border/80 bg-muted/20 p-3 space-y-1.5">
                <span className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1.5">
                  <Binary className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Transaction Hash (EVM)
                </span>
                <HashDisplay value={anchorData.txHash} truncateLength={10} />
              </div>
            </div>

            {/* Calldata Mathematical Proof Explainer */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                  <Binary className="w-3.5 h-3.5" aria-hidden="true" />
                  EVM Calldata Equivalence Proof
                </h4>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary">
                  0x{anchorData.contentHash.substring(0, 10)}...
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The content hash is anchored by sending a 0-value transaction with{' '}
                <code className="font-mono text-foreground font-semibold px-1 rounded bg-muted/60">
                  0x{anchorData.contentHash.substring(0, 8)}...
                </code>{' '}
                in the transaction data payload. Verifiers independently fetch the raw transaction
                from Ethereum RPC and confirm that{' '}
                <code className="font-mono text-foreground font-semibold">tx.data === 0x + contentHash</code>.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyText(`txHash: ${anchorData.txHash}\ncontentHash: ${anchorData.contentHash}\nblock: ${anchorData.blockNumber}\nchain: ${anchorData.chainId}`, 'fullProof')}
                className="text-xs font-medium gap-1.5"
              >
                {copiedField === 'fullProof' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-status-verified" aria-hidden="true" />
                    <span>Proof Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Full Proof</span>
                  </>
                )}
              </Button>

              <Button
                size="sm"
                asChild
                className="text-xs font-semibold gap-1.5"
              >
                <Link to={`/verify/${encodeURIComponent(anchorData.credentialNumber)}`}>
                  <span>Run 6-Point Verification</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
