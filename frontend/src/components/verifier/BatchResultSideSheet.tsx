import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/dialog';
import { VerificationResultHero } from './VerificationResultHero';
import type { BatchItemResult, VerificationResult, VerificationStatus } from '../../types';

interface BatchResultSideSheetProps {
  item: BatchItemResult | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const BatchResultSideSheet: React.FC<BatchResultSideSheetProps> = ({
  item,
  open,
  onOpenChange,
}) => {
  if (!item) return null;

  const resolvedResult: VerificationResult = item.verificationResult ?? {
    valid: item.valid,
    status: (item.status as VerificationStatus) || 'UNAVAILABLE',
    credentialNumber: item.credentialNumber || '',
    reason: item.errorMessage || (item.valid ? 'Verification passed' : 'Verification failed'),
    issuerId: '',
    issuerName: item.issuerName || '',
    issuerDomain: '',
    issuerVerified: false,
    claims: {},
    issuedAt: '',
    expiresAt: null,
    verifiedAt: '',
    anchorTxHash: null,
    anchorBlockNumber: null,
    anchorChainId: null,
    anchorVerified: item.checks?.onChainAnchor ?? false,
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto border border-border/80 bg-card p-6 sm:p-8 shadow-xl rounded-2xl">
        <DialogHeader className="pb-3 border-b border-border/60">
          <DialogTitle className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            Verification Result
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground font-mono truncate">
            {item.fileName} {item.credentialNumber ? `• ${item.credentialNumber}` : ''}
          </DialogDescription>
        </DialogHeader>

        <div className="pt-2">
          <VerificationResultHero
            result={resolvedResult}
            checks={item.checks}
            envelopeMeta={{
              subjectName: item.recipientName,
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

