import React from 'react';
import { ShieldCheck, ShieldAlert, ShieldX, Clock, FileQuestion, WifiOff } from 'lucide-react';
import type { VerificationStatus } from '../../types/verifier';
import { StatusBadge } from '../common/StatusBadge';

const SEAL: Record<VerificationStatus, { icon: React.ReactNode; title: string; subtitle: string; tone: string; next: string }> = {
  VALID: {
    icon: <ShieldCheck className="w-8 h-8 text-status-verified" />,
    title: 'Genuine certificate',
    subtitle: 'Certificate Valid',
    tone: 'text-status-verified border-status-verified/40 bg-status-verified/10',
    next: 'You can rely on this record.',
  },
  TAMPERED: {
    icon: <ShieldAlert className="w-8 h-8 text-status-tampered" />,
    title: 'Changed since issue',
    subtitle: 'Verification Failed',
    tone: 'text-status-tampered border-status-tampered/40 bg-status-tampered/10',
    next: 'Ask the issuer for a fresh copy.',
  },
  REVOKED: {
    icon: <ShieldX className="w-8 h-8 text-status-revoked" />,
    title: 'Withdrawn by issuer',
    subtitle: 'Certificate Revoked',
    tone: 'text-status-revoked border-status-revoked/40 bg-status-revoked/10',
    next: 'Contact the issuing institution.',
  },
  EXPIRED: {
    icon: <Clock className="w-8 h-8 text-status-expired" />,
    title: 'Past its validity',
    subtitle: 'Certificate Expired',
    tone: 'text-status-expired border-status-expired/40 bg-status-expired/10',
    next: 'Check whether a renewed certificate exists.',
  },
  NOT_FOUND: {
    icon: <FileQuestion className="w-8 h-8 text-status-neutral" />,
    title: 'No matching record',
    subtitle: 'Not Found',
    tone: 'text-status-neutral border-status-neutral/40 bg-status-neutral/10',
    next: 'Check the credential ID and try again.',
  },
  UNAVAILABLE: {
    icon: <WifiOff className="w-8 h-8 text-status-neutral" />,
    title: 'Check unavailable',
    subtitle: 'Verification Unavailable',
    tone: 'text-status-neutral border-status-neutral/40 bg-status-neutral/10',
    next: 'Blockchain or IPFS check unreachable. Try again shortly.',
  },
};

export const ResultSeal: React.FC<{ status: VerificationStatus; reason: string }> = ({ status, reason }) => {
  const s = SEAL[status] ?? SEAL.UNAVAILABLE;
  return (
    <div className={`rounded-xl border p-6 text-center space-y-3 ${s.tone}`}>
      <div className="flex justify-center">{s.icon}</div>
      <div className="flex justify-center items-center gap-2">
        <StatusBadge status={status} />
        <span className="text-xs font-semibold uppercase tracking-wider">{s.subtitle}</span>
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight">{s.title}</h2>
      <p className="text-sm">{reason}</p>
      <p className="text-sm font-semibold">{s.next}</p>
    </div>
  );
};

