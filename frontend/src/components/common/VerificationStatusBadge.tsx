import React from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Clock,
  HelpCircle,
  AlertTriangle,
} from 'lucide-react';
import { Badge } from '../ui/badge';
import type { VerificationStatus } from '../../types';
import { cn } from '@/lib/utils';

interface VerificationStatusBadgeProps {
  status: VerificationStatus | string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const VerificationStatusBadge: React.FC<VerificationStatusBadgeProps> = ({
  status,
  className = '',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-semibold',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  const normalized = String(status || '').trim().toUpperCase();

  switch (normalized) {
    case 'VALID':
    case 'ACTIVE':
    case 'APPROVED':
    case 'VERIFIED':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-verified/10 text-status-verified border-status-verified/30 font-medium inline-flex items-center rounded-full',
            sizeClasses[size],
            className
          )}
        >
          <ShieldCheck className={cn(iconSizes[size], 'text-status-verified shrink-0')} />
          <span>{status}</span>
        </Badge>
      );
    case 'TAMPERED':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-tampered/10 text-status-tampered border-status-tampered/30 font-medium inline-flex items-center rounded-full',
            sizeClasses[size],
            className
          )}
        >
          <ShieldAlert className={cn(iconSizes[size], 'text-status-tampered shrink-0')} />
          <span>{status}</span>
        </Badge>
      );
    case 'REVOKED':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-revoked/10 text-status-revoked border-status-revoked/30 font-medium inline-flex items-center rounded-full',
            sizeClasses[size],
            className
          )}
        >
          <ShieldX className={cn(iconSizes[size], 'text-status-revoked shrink-0')} />
          <span>{status}</span>
        </Badge>
      );
    case 'EXPIRED':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-expired/10 text-status-expired border-status-expired/30 font-medium inline-flex items-center rounded-full',
            sizeClasses[size],
            className
          )}
        >
          <Clock className={cn(iconSizes[size], 'text-status-expired shrink-0')} />
          <span>{status}</span>
        </Badge>
      );
    case 'PENDING':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-expired/10 text-status-expired border-status-expired/30 font-medium inline-flex items-center rounded-full',
            sizeClasses[size],
            className
          )}
        >
          <Clock className={cn(iconSizes[size], 'text-status-expired shrink-0')} />
          <span>{status}</span>
        </Badge>
      );
    case 'NOT_FOUND':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-neutral/10 text-status-neutral border-status-neutral/30 font-medium inline-flex items-center rounded-full',
            sizeClasses[size],
            className
          )}
        >
          <HelpCircle className={cn(iconSizes[size], 'text-status-neutral shrink-0')} />
          <span>{status}</span>
        </Badge>
      );
    case 'UNAVAILABLE':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-neutral/10 text-status-neutral border-status-neutral/30 font-medium inline-flex items-center rounded-full',
            sizeClasses[size],
            className
          )}
        >
          <AlertTriangle className={cn(iconSizes[size], 'text-status-neutral shrink-0')} />
          <span>{status}</span>
        </Badge>
      );
    case 'NEUTRAL':
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-neutral/10 text-status-neutral border-status-neutral/30 font-medium inline-flex items-center rounded-full',
            sizeClasses[size],
            className
          )}
        >
          <HelpCircle className={cn(iconSizes[size], 'text-status-neutral shrink-0')} />
          <span>{status}</span>
        </Badge>
      );
    default:
      return (
        <Badge
          variant="outline"
          className={cn(
            'bg-status-neutral/10 text-status-neutral border-status-neutral/30 font-medium inline-flex items-center rounded-full',
            sizeClasses[size],
            className
          )}
        >
          <span>{status}</span>
        </Badge>
      );
  }
};
