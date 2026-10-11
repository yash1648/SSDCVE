import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { Users, Building2, ShieldAlert, Activity, ShieldCheck } from 'lucide-react';
import type { AdminUserResponse, AdminIssuerResponse, AdminVerificationResponse } from '../../types';

interface AdminStatsCardsProps {
  users: AdminUserResponse[];
  issuers: AdminIssuerResponse[];
  verifications: AdminVerificationResponse[];
  isLoading?: boolean;
}

const StatCardSkeleton: React.FC = () => (
  <Card className="border-border shadow-sm" aria-busy="true">
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="w-8 h-8 rounded-lg" />
    </CardHeader>
    <CardContent>
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-3 w-28 mt-2" />
    </CardContent>
  </Card>
);

export const AdminStatsCards: React.FC<AdminStatsCardsProps> = ({
  users,
  issuers,
  verifications,
  isLoading = false,
}) => {
  const activeIssuersCount = issuers.filter((i) => i.verified).length;
  const pendingIssuersCount = issuers.filter((i) => !i.verified).length;
  const totalAccountsCount = users.length;
  const totalVerificationsCount = verifications.length;
  const tamperAlertsCount = verifications.filter(
    (v) => (v as any).status === 'TAMPERED' || v.result === 'TAMPERED'
  ).length;

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true" aria-label="Loading statistics">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* 1. Active Issuers */}
      <Card className="border-border shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Active Issuers
          </CardTitle>
          <div className="w-8 h-8 rounded-lg bg-status-verified/10 text-status-verified flex items-center justify-center">
            <Building2 className="w-4 h-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground tabular-nums">{activeIssuersCount}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {pendingIssuersCount > 0
              ? `${pendingIssuersCount} pending verification`
              : 'All institutions verified'}
          </p>
        </CardContent>
      </Card>

      {/* 2. Total Accounts */}
      <Card className="border-border shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Total Accounts
          </CardTitle>
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground tabular-nums">{totalAccountsCount}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Registered platform accounts
          </p>
        </CardContent>
      </Card>

      {/* 3. Total Verifications */}
      <Card className="border-border shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Total Verifications
          </CardTitle>
          <div className="w-8 h-8 rounded-lg bg-muted text-foreground flex items-center justify-center">
            <Activity className="w-4 h-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground tabular-nums">{totalVerificationsCount}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Cryptographic checks performed
          </p>
        </CardContent>
      </Card>

      {/* 4. Tamper Alerts */}
      <Card
        className={`shadow-sm transition-shadow ${
          tamperAlertsCount > 0
            ? 'border-status-tampered/40 bg-status-tampered/5 hover:border-status-tampered/60'
            : 'border-border hover:shadow-md'
        }`}
      >
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle
            className={`text-xs font-semibold uppercase tracking-wider ${
              tamperAlertsCount > 0 ? 'text-status-tampered' : 'text-muted-foreground'
            }`}
          >
            Tamper Alerts
          </CardTitle>
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              tamperAlertsCount > 0
                ? 'bg-status-tampered/15 text-status-tampered'
                : 'bg-muted text-foreground'
            }`}
          >
            {tamperAlertsCount > 0 ? (
              <ShieldAlert className="w-4 h-4" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div
            className={`text-2xl font-bold tabular-nums ${
              tamperAlertsCount > 0 ? 'text-status-tampered' : 'text-foreground'
            }`}
          >
            {tamperAlertsCount}
          </div>
          <p
            className={`text-xs mt-1 ${
              tamperAlertsCount > 0 ? 'text-status-tampered font-medium' : 'text-muted-foreground'
            }`}
          >
            {tamperAlertsCount > 0
              ? 'Cryptographic anomalies detected'
              : 'Zero tampering detected'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};