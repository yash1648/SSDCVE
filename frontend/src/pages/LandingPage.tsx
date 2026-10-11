import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { FileCheck2, ArrowRight, ShieldCheck, Search, Award, Blocks } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { FileDropzone } from '@/components/common/FileDropzone';
import { useAuth } from '../hooks/useAuth';
import { verifierApi } from '../lib/api';

const formatUtc = (iso: string): string => {
  const d = new Date(iso);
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

// Registry landing: interactive verification hero, live chain record strip, 3-step custody explainer, and closing call.
export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, getDashboardPath } = useAuth();
  const dashboard = user ? getDashboardPath(user.role) : null;
  const [manualId, setManualId] = useState('');

  const {
    data: chainStatus,
    isLoading: statusLoading,
    isError: statusError,
  } = useQuery({
    queryKey: ['chain-status'],
    queryFn: verifierApi.getChainStatus,
    staleTime: 30000,
    refetchInterval: 60000,
    retry: false,
  });

  const {
    data: recentAnchors,
    isLoading: anchorsLoading,
    isError: anchorsError,
  } = useQuery({
    queryKey: ['recent-anchors', 5],
    queryFn: () => verifierApi.getRecentAnchors(5),
    staleTime: 30000,
    refetchInterval: 60000,
    retry: false,
  });

  const loading = statusLoading || anchorsLoading;
  const failed = statusError || anchorsError;
  const showStrip = !failed && (loading || chainStatus);

  const handleManualLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = manualId.trim();
    if (!trimmed) return;
    navigate(`/verify/${encodeURIComponent(trimmed)}`);
  };

  const handleFileDrop = (files: File[]) => {
    if (files.length > 0) {
      navigate('/verify', { state: { file: files[0] } });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
      {/* Hero: Two-column layout with value proposition and interactive Quick Check */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Value proposition */}
        <div className="lg:col-span-7 space-y-5">
          {chainStatus && !statusError ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-muted/40 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>
                <strong className="font-semibold text-foreground tabular-nums">
                  {chainStatus.anchoredCount}
                </strong>{' '}
                certificates recorded and counting
              </span>
            </div>
          ) : statusLoading ? (
            <Skeleton className="h-7 w-64 rounded-full" />
          ) : null}

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
            Certificates you can verify in seconds.
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            SSDCVE is a verification registry. Institutions record certificates
            here, graduates carry them, and anyone can confirm one is genuine.
            No account needed to check.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button size="lg" asChild className="min-h-[44px] sm:min-h-[48px] px-6 text-sm font-semibold shadow-xs">
              <Link to="/verify">
                <FileCheck2 className="h-4 w-4" />
                Check a certificate
              </Link>
            </Button>
            {isAuthenticated && dashboard ? (
              <Button size="lg" variant="outline" asChild className="min-h-[44px] sm:min-h-[48px] px-6 text-sm font-semibold">
                <Link to={dashboard}>Go to dashboard</Link>
              </Button>
            ) : (
              <Button size="lg" variant="outline" asChild className="min-h-[44px] sm:min-h-[48px] px-6 text-sm font-semibold">
                <Link to="/register">Create account</Link>
              </Button>
            )}
          </div>
        </div>

        {/* Right Column: Interactive Quick Check card */}
        <div className="lg:col-span-5 w-full">
          <div className="rounded-2xl border border-border/90 bg-card p-6 sm:p-7 shadow-xs">
            <div className="mb-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Quick Verification
              </div>
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Instant Certificate Check
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Drop a certificate envelope or enter a reference ID.
              </p>
            </div>

            <div className="space-y-4">
              <FileDropzone
                accept=".json,application/json"
                label="Drop credential file"
                description="Drag & drop or click to choose (.json, max 20MB)"
                onFileSelect={handleFileDrop}
              />

              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <span className="relative bg-card px-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  or enter reference ID
                </span>
              </div>

              <form onSubmit={handleManualLookup} className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="e.g. 123e4567-e89b..."
                    value={manualId}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setManualId(e.target.value)}
                    className="font-mono text-xs tabular-nums min-h-[44px]"
                  />
                  <Button
                    type="submit"
                    disabled={!manualId.trim()}
                    className="min-h-[44px] px-4 font-semibold text-xs shrink-0 gap-1.5"
                  >
                    <Search className="w-3.5 h-3.5" aria-hidden="true" />
                    Lookup
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Live record strip: real numbers, zero-CLS skeletons, hidden on failure */}
      {showStrip && (
        <section aria-label="Latest registry records" className="border-y border-border py-6">
          {loading ? (
            <div className="space-y-4 min-h-[140px] flex flex-col justify-center" aria-busy="true" aria-label="Loading registry records">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Skeleton className="h-5 w-72" />
                <Skeleton className="h-4 w-32" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          ) : (
            chainStatus && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>
                      Certificates recorded:{' '}
                      <strong className="text-foreground tabular-nums font-semibold">
                        {chainStatus.anchoredCount}
                      </strong>
                    </span>
                    <span className="text-border" aria-hidden="true">·</span>
                    <span>
                      Chain record:{' '}
                      <span className="font-mono text-xs px-2 py-0.5 rounded bg-muted/60 border border-border/60 text-foreground tabular-nums font-semibold">
                        #{chainStatus.chainId}
                      </span>
                    </span>
                    {chainStatus.latestBlock !== null && (
                      <>
                        <span className="text-border" aria-hidden="true">·</span>
                        <span>
                          Latest block:{' '}
                          <span className="font-mono text-xs px-2 py-0.5 rounded bg-muted/60 border border-border/60 text-foreground tabular-nums font-semibold">
                            #{chainStatus.latestBlock}
                          </span>
                        </span>
                      </>
                    )}
                  </div>
                  <Link
                    to="/chain"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline min-h-[44px]"
                  >
                    Inspect the record <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {recentAnchors && recentAnchors.length > 0 && (
                  <div className="divide-y divide-border border-y border-border">
                    {recentAnchors.map((a) => (
                      <div
                        key={a.credentialNumber}
                        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-2.5 text-sm"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs px-2 py-1 rounded bg-muted/50 border border-border/60 text-foreground tabular-nums font-semibold">
                            {a.credentialNumber}
                          </span>
                          <span className="text-muted-foreground text-xs sm:text-sm font-medium">
                            {a.issuerName}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums ml-auto">
                          {a.blockNumber !== null && (
                            <span className="font-mono bg-muted/40 px-2 py-0.5 rounded border border-border/40 text-foreground">
                              block #{a.blockNumber}
                            </span>
                          )}
                          <span>{formatUtc(a.anchoredAt)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          )}
        </section>
      )}

      {/* 3-Step Custody Explainer */}
      <section aria-label="How verification works" className="space-y-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            How verification works
          </h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-xl">
            A decentralized chain of custody guarantees that every issued credential is tamper-proof, authentic, and mathematically verifiable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Cryptographic Issue',
              desc: 'Accredited institutions sign certificate payloads using their registered Ed25519 cryptographic keys, establishing undeniable authorship.',
              icon: Award,
            },
            {
              step: '02',
              title: 'Merkle Blockchain Anchor',
              desc: 'Certificate hashes are bundled into cryptographic Merkle trees and anchored permanently to the distributed blockchain ledger.',
              icon: Blocks,
            },
            {
              step: '03',
              title: 'Instant Mathematical Proof',
              desc: 'Anyone can verify signature integrity, Merkle inclusion proofs, and registry revocation standing in milliseconds without intermediaries.',
              icon: ShieldCheck,
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-border/90 bg-card p-6 shadow-xs hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                    {item.step}
                  </span>
                  <item.icon className="w-5 h-5 text-muted-foreground" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-foreground tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing call */}
      <section className="rounded-2xl border border-border/90 bg-card p-6 sm:p-10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Hold a certificate to verify?
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Bring the file or its reference number. The cryptographic proof takes seconds and requires no account.
          </p>
        </div>
        <Button size="lg" asChild className="min-h-[44px] sm:min-h-[48px] px-6 text-sm font-semibold shrink-0 shadow-xs">
          <Link to="/verify">
            <FileCheck2 className="h-4 w-4" />
            Check a certificate
          </Link>
        </Button>
      </section>
    </div>
  );
};
