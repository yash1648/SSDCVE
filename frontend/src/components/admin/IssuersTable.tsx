import React, { useState } from 'react';
import { DataTable, type Column } from '../common/DataTable';
import { DateTime } from '../common/DateTime';
import { Button } from '../ui/button';
import { CheckCircle2, Clock, Check, Loader2 } from 'lucide-react';
import { adminApi } from '../../lib/api';
import { toast } from 'sonner';
import type { AdminIssuerResponse } from '../../types';

interface IssuersTableProps {
  issuers: AdminIssuerResponse[];
  isLoading?: boolean;
  onRefresh: () => void;
}

export const IssuersTable: React.FC<IssuersTableProps> = ({ issuers, onRefresh, isLoading = false }) => {
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  const columns: Column<AdminIssuerResponse>[] = [
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      accessor: (issuer) => (
        <span className="font-semibold text-foreground text-sm">{issuer.name}</span>
      ),
    },
    {
      key: 'domain',
      header: 'Domain',
      sortable: true,
      accessor: (issuer) => (
        <span className="text-muted-foreground text-xs font-mono tabular-nums">{issuer.domain}</span>
      ),
    },
    {
      key: 'verified',
      header: 'Status',
      sortable: true,
      accessor: (issuer) =>
        issuer.verified ? (
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-status-verified/30 bg-status-verified/10 text-status-verified px-2.5 py-0.5 text-xs font-medium"
            role="status"
            aria-label="Verified"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Verified
          </span>
        ) : (
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-status-expired/30 bg-status-expired/10 text-status-expired px-2.5 py-0.5 text-xs font-medium"
            role="status"
            aria-label="Pending Approval"
          >
            <Clock className="w-3.5 h-3.5" />
            Pending Approval
          </span>
        ),
    },
    {
      key: 'createdAt',
      header: 'Created (UTC)',
      sortable: true,
      accessor: (issuer) => <DateTime value={issuer.createdAt} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      accessor: (issuer) => {
        if (issuer.verified) return null;
        const isVerifying = verifyingId === issuer.id;
        return (
          <div className="flex justify-end">
            <Button
              variant="default"
              size="sm"
              disabled={isVerifying}
              onClick={async (e) => {
                e.stopPropagation();
                setVerifyingId(issuer.id);
                try {
                  await adminApi.verifyIssuer(issuer.id);
                  toast.success(`Institution "${issuer.name}" approved successfully.`);
                  onRefresh();
                } catch (error) {
                  const message = error instanceof Error ? error.message : 'Failed to approve institution.';
                  toast.error(message, { id: `verify-error-${issuer.id}` });
                } finally {
                  setVerifyingId(null);
                }
              }}
              className="gap-1.5 min-h-[44px] px-3.5 font-semibold active:scale-[0.985] motion-reduce:active:scale-100"
              aria-busy={isVerifying}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="animate-spin w-3.5 h-3.5" aria-hidden="true" />
                  Approving...
                </>
              ) : (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Approve Institution
                </>
              )}
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <DataTable
        isLoading={isLoading}
        emptyMessage="No institutions waiting."
        data={issuers}
        columns={columns}
        searchPlaceholder="Search institutions by name or domain..."
        searchFilter={(issuer, q) =>
          issuer.name.toLowerCase().includes(q) || issuer.domain.toLowerCase().includes(q)
        }
      />
    </>
  );
};