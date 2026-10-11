import React from 'react';
import { CheckCircle2, XCircle, AlertCircle, Clock, HelpCircle, AlertTriangle } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status:
    | 'ACTIVE'
    | 'REVOKED'
    | 'EXPIRED'
    | 'PENDING'
    | 'APPROVED'
    | 'VALID'
    | 'VERIFIED'
    | 'TAMPERED'
    | 'NOT_FOUND'
    | 'UNAVAILABLE'
    | 'NEUTRAL'
    | string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const normalized = String(status || '').trim().toUpperCase();

  switch (normalized) {
    case 'ACTIVE':
    case 'VALID':
    case 'APPROVED':
    case 'VERIFIED':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-verified/10 text-status-verified border-status-verified/30 font-medium inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
            className
          )}
        >
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-status-verified" />
          <span>{status}</span>
        </Badge>
      );
    case 'TAMPERED':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-tampered/10 text-status-tampered border-status-tampered/30 font-medium inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
            className
          )}
        >
          <XCircle className="w-3.5 h-3.5 shrink-0 text-status-tampered" />
          <span>{status}</span>
        </Badge>
      );
    case 'REVOKED':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-revoked/10 text-status-revoked border-status-revoked/30 font-medium inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
            className
          )}
        >
          <XCircle className="w-3.5 h-3.5 shrink-0 text-status-revoked" />
          <span>{status}</span>
        </Badge>
      );
    case 'EXPIRED':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-expired/10 text-status-expired border-status-expired/30 font-medium inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
            className
          )}
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-status-expired" />
          <span>{status}</span>
        </Badge>
      );
    case 'PENDING':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-expired/10 text-status-expired border-status-expired/30 font-medium inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
            className
          )}
        >
          <Clock className="w-3.5 h-3.5 shrink-0 text-status-expired" />
          <span>{status}</span>
        </Badge>
      );
    case 'NOT_FOUND':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-neutral/10 text-status-neutral border-status-neutral/30 font-medium inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
            className
          )}
        >
          <HelpCircle className="w-3.5 h-3.5 shrink-0 text-status-neutral" />
          <span>{status}</span>
        </Badge>
      );
    case 'UNAVAILABLE':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-neutral/10 text-status-neutral border-status-neutral/30 font-medium inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
            className
          )}
        >
          <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-status-neutral" />
          <span>{status}</span>
        </Badge>
      );
    case 'NEUTRAL':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-neutral/10 text-status-neutral border-status-neutral/30 font-medium inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
            className
          )}
        >
          <HelpCircle className="w-3.5 h-3.5 shrink-0 text-status-neutral" />
          <span>{status}</span>
        </Badge>
      );
    default:
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-neutral/10 text-status-neutral border-status-neutral/30 font-medium inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
            className
          )}
        >
          <span>{status}</span>
        </Badge>
      );
  }
};
