import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ShieldAlert,
  Copy,
  Check,
  Blocks,
  Binary,
  Layers,
  ArrowRight,
  Cpu,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';
import { verifierApi } from '../../lib/api';

interface TransactionDetailModalProps {
  credentialNumber: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TransactionDetailModal: React.FC<TransactionDetailModalProps> = ({
  credentialNumber,
  isOpen,
  onClose,
}) => {
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const {
    data: anchor,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['anchor-detail', credentialNumber],
    queryFn: () => (credentialNumber ? verifierApi.getAnchor(credentialNumber) : null),
    enabled: isOpen && !!credentialNumber,
    staleTime: 60000,
  });

  const copyToClipboard = async (text: string, field: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback silently if copy fails
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border/80 bg-card/95 backdrop-blur-xl shadow-2xl p-6 sm:p-7">
        <DialogHeader className="space-y-1.5 pb-2 border-b border-border/60">
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              <Blocks className="w-3.5 h-3.5" aria-hidden="true" />
              On-Chain Record Inspector
            </div>
            {anchor && (
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                  anchor.anchorVerified
                    ? 'bg-status-verified/10 text-status-verified border-status-verified/30'
                    : 'bg-status-tampered/10 text-status-tampered border-status-tampered/30'
                }`}
              >
                {anchor.anchorVerified ? (
                  <>
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                    Verified On-Chain
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-3 h-3" aria-hidden="true" />
                    Record Discrepancy
                  </>
                )}
              </span>
            )}
          </div>
          <DialogTitle className="font-mono text-lg sm:text-xl font-bold tracking-tight text-foreground">
            {credentialNumber || 'Loading anchor...'}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Cryptographic audit of block height, transaction input calldata, and state immutability.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-4 py-4" aria-busy="true">
            <Skeleton className="h-16 w-full rounded-xl" />
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-24 w-full rounded-xl" />
          </div>
        ) : isError || !anchor ? (
          <div className="py-8 text-center space-y-2">
            <p className="text-sm font-medium text-foreground">No on-chain anchor found</p>
            <p className="text-xs text-muted-foreground">
              This credential number was not located in the ledger registry.
            </p>
          </div>
        ) : (
          <div className="space-y-5 py-3">
            {/* 3 Metric Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-border/70 bg-muted/30 p-3">
                <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Block Height
                </span>
                <p className="text-base font-bold font-mono tabular-nums text-foreground mt-1">
                  {anchor.blockNumber !== null ? `#${anchor.blockNumber}` : 'Pending'}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/30 p-3">
                <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-sky-500" aria-hidden="true" />
                  EVM Network
                </span>
                <p className="text-base font-bold font-mono tabular-nums text-foreground mt-1">
                  Chain #{anchor.chainId}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/30 p-3">
                <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-status-verified" aria-hidden="true" />
                  Audit Status
                </span>
                <p className="text-base font-bold text-foreground mt-1 text-xs sm:text-sm">
                  {anchor.anchorVerified ? 'Genuine Match' : 'Unconfirmed'}
                </p>
              </div>
            </div>

            {/* Transaction Hash */}
            <div className="rounded-xl border border-border/80 bg-muted/20 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-muted-foreground flex items-center gap-1.5">
                  <Binary className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Transaction Hash (EVM)
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(anchor.txHash, 'txHash')}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                >
                  {copiedField === 'txHash' ? (
                    <>
                      <Check className="w-3 h-3 text-status-verified" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      Copy Hash
                    </>
                  )}
                </button>
              </div>
              <div className="p-2.5 rounded-lg bg-background border border-border/60 font-mono text-xs text-foreground break-all select-all">
                {anchor.txHash}
              </div>
            </div>

            {/* Content Hash (SHA-256) */}
            <div className="rounded-xl border border-border/80 bg-muted/20 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-muted-foreground flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-status-verified" aria-hidden="true" />
                  Certificate Content Hash (SHA-256)
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(anchor.contentHash, 'contentHash')}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                >
                  {copiedField === 'contentHash' ? (
                    <>
                      <Check className="w-3 h-3 text-status-verified" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      Copy SHA-256
                    </>
                  )}
                </button>
              </div>
              <div className="p-2.5 rounded-lg bg-background border border-border/60 font-mono text-xs text-foreground break-all select-all">
                {anchor.contentHash}
              </div>
            </div>

            {/* Calldata Mathematical Proof Explainer */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                  <Binary className="w-3.5 h-3.5" aria-hidden="true" />
                  EVM Calldata Equivalence Proof
                </h4>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary">
                  Data: 0x{anchor.contentHash.substring(0, 12)}...
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The content hash is anchored by sending a 0-value transaction with{' '}
                <code className="font-mono text-foreground font-semibold px-1 rounded bg-muted/60">
                  0x{anchor.contentHash.substring(0, 8)}...
                </code>{' '}
                in the transaction data payload. Verifiers independently fetch the raw transaction
                from Ethereum RPC and confirm that{' '}
                <code className="font-mono text-foreground font-semibold">tx.data === 0x + contentHash</code>.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onClose}
                className="text-xs font-medium"
              >
                Close
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  asChild
                  className="text-xs font-semibold gap-1.5"
                >
                  <Link to={`/verify/${encodeURIComponent(anchor.credentialNumber)}`}>
                    <span>Run Full Verification</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
