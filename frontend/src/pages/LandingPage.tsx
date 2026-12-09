import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  FileCheck2,
  ArrowRight,
  ShieldCheck,
  Search,
  Award,
  Blocks,
  CheckCircle2,
  Sparkles,
  Lock,
} from 'lucide-react';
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
    <div className="relative isolate overflow-hidden">
      {/* Primary ambient radial background glow */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl"
        aria-hidden="true"
      >
        <div className="aspect-[1108/632] w-[68rem] flex-none bg-gradient-to-tr from-primary/25 via-sky-500/20 to-indigo-500/25 opacity-40 dark:opacity-30" />
      </div>

      {/* Modern micro-grid canvas overlay with radial fade */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,white_10%,transparent_75%)] bg-[linear-gradient(to_right,hsl(var(--border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.35)_1px,transparent_1px)] bg-[size:32px_32px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-20 space-y-12 sm:space-y-20">
        {/* Hero: Two-column layout with value proposition and interactive Quick Check */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column: Value proposition */}
          <div className="lg:col-span-7 space-y-6">
            {chainStatus && !statusError ? (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/80 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-2xs hover:border-primary/40 transition-colors">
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
                <span className="text-border" aria-hidden="true">
                  ·
                </span>
                <span className="text-primary font-semibold hidden sm:inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Active Anchor
                </span>
              </div>
            ) : statusLoading ? (
              <Skeleton className="h-7 w-64 rounded-full" />
            ) : null}

            <div className="space-y-4">
              <h1 className="font-display text-[1.875rem] leading-[1.12] sm:text-5xl lg:text-6xl font-extrabold tracking-tight sm:tracking-tighter text-foreground sm:leading-[1.08]">
                Certificates you can{' '}
                <span className="bg-gradient-to-r from-primary via-sky-400 to-indigo-500 bg-clip-text text-transparent">
                  verify in seconds.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl font-normal">
                SSDCVE is a decentralized verification registry. Accredited institutions record
                certificates on-chain, graduates carry them in sovereign wallets, and employers
                confirm tamper-proof authenticity in milliseconds. No account needed to check.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-2">
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto h-12 px-7 text-sm font-semibold shadow-xs hover:shadow-md active:scale-[0.985] motion-reduce:active:scale-100 gap-2"
              >
                <Link to="/verify">
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                  <span>Check a certificate</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </Link>
              </Button>
              {isAuthenticated && dashboard ? (
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="w-full sm:w-auto h-12 px-7 text-sm font-semibold border-border/80 bg-background/60 backdrop-blur-xs hover:bg-muted/50 active:scale-[0.985] motion-reduce:active:scale-100"
                >
                  <Link to={dashboard}>Go to dashboard</Link>
                </Button>
              ) : (
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="w-full sm:w-auto h-12 px-7 text-sm font-semibold border-border/80 bg-background/60 backdrop-blur-xs hover:bg-muted/50 active:scale-[0.985] motion-reduce:active:scale-100"
                >
                  <Link to="/register">Create account</Link>
                </Button>
              )}
            </div>

            {/* Cryptographic Trust Pillars Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted/40 border border-border/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-status-verified shrink-0" aria-hidden="true" />
                <span>100% Free Public Verification</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted/40 border border-border/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-status-verified shrink-0" aria-hidden="true" />
                <span>Ed25519 Signatures</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted/40 border border-border/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-status-verified shrink-0" aria-hidden="true" />
                <span>Decentralized IPFS Pinning</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quick Check card */}
          <div className="lg:col-span-5 w-full relative">
            {/* Ambient backlight glow for card */}
            <div
              className="pointer-events-none absolute -inset-2 -z-10 bg-gradient-to-tr from-primary/15 via-sky-500/10 to-indigo-500/15 rounded-3xl blur-2xl opacity-60 dark:opacity-40"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-3xl border border-border/90 bg-card/95 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_12px_40px_rgb(0,0,0,0.06),0_1px_3px_rgb(0,0,0,0.02)] dark:shadow-[0_12px_40px_rgb(0,0,0,0.5),0_1px_3px_rgb(0,0,0,0.3)] transition-all hover:border-primary/50">
              {/* Subtle top edge luminous highlight line */}
              <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
                aria-hidden="true"
              />

              <div className="mb-4">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full uppercase tracking-wider mb-2.5">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Instant Verification
                </div>
                <h2 className="text-xl font-bold tracking-tight text-foreground">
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
                    <div className="w-full border-t border-border/80" />
                  </div>
                  <span className="relative bg-card px-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    or enter reference ID
                  </span>
                </div>

                <form onSubmit={handleManualLookup} className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Input
                      type="text"
                      placeholder="e.g. 123e4567-e89b..."
                      value={manualId}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setManualId(e.target.value)
                      }
                      className="font-mono text-xs tabular-nums h-11"
                    />
                    <Button
                      type="submit"
                      disabled={!manualId.trim()}
                      className="h-11 px-4 font-semibold text-xs shrink-0 gap-1.5 w-full sm:w-auto active:scale-[0.985] motion-reduce:active:scale-100"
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
          <section
            aria-label="Latest registry records"
            className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/85 backdrop-blur-md p-6 sm:p-7 shadow-xs"
          >
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
              aria-hidden="true"
            />
            {loading ? (
              <div
                className="space-y-4 min-h-[140px] flex flex-col justify-center"
                aria-busy="true"
                aria-label="Loading registry records"
              >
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
                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground pb-3 border-b border-border/60">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-status-verified" aria-hidden="true" />
                        Certificates recorded:{' '}
                        <strong className="text-foreground tabular-nums font-semibold">
                          {chainStatus.anchoredCount}
                        </strong>
                      </span>
                      <span className="text-border" aria-hidden="true">
                        ·
                      </span>
                      <span>
                        Chain record:{' '}
                        <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-muted/70 border border-border/70 text-foreground tabular-nums font-semibold">
                          #{chainStatus.chainId}
                        </span>
                      </span>
                      {chainStatus.latestBlock !== null && (
                        <>
                          <span className="text-border" aria-hidden="true">
                            ·
                          </span>
                          <span>
                            Latest block:{' '}
                            <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-muted/70 border border-border/70 text-foreground tabular-nums font-semibold">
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
                    <div className="divide-y divide-border/60">
                      {recentAnchors.map((a) => (
                        <div
                          key={a.credentialNumber}
                          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-3 text-sm hover:bg-muted/40 px-3 rounded-xl transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-muted/70 border border-border/80 text-foreground tabular-nums font-semibold">
                              {a.credentialNumber}
                            </span>
                            <span className="text-foreground text-xs sm:text-sm font-medium">
                              {a.issuerName}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums ml-auto">
                            {a.blockNumber !== null && (
                              <span className="font-mono bg-muted/50 px-2 py-0.5 rounded border border-border/50 text-foreground">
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
        <section aria-label="How verification works" className="space-y-8">
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Cryptographic Guarantees
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              How verification works
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl">
              A decentralized chain of custody guarantees that every issued credential is
              tamper-proof, authentic, and mathematically verifiable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Cryptographic Issue',
                desc: 'Accredited institutions sign certificate payloads using their registered Ed25519 cryptographic keys, establishing undeniable authorship.',
                icon: Award,
                accentTone: 'via-sky-500/40',
                badgeTone: 'bg-sky-500/10 text-sky-500 border-sky-500/20',
                iconTone: 'group-hover:text-sky-500 group-hover:bg-sky-500/10 group-hover:border-sky-500/30',
              },
              {
                step: '02',
                title: 'Merkle Blockchain Anchor',
                desc: 'Certificate hashes are bundled into cryptographic Merkle trees and anchored permanently to the distributed blockchain ledger.',
                icon: Blocks,
                accentTone: 'via-indigo-500/40',
                badgeTone: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
                iconTone: 'group-hover:text-indigo-500 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30',
              },
              {
                step: '03',
                title: 'Instant Mathematical Proof',
                desc: 'Anyone can verify signature integrity, Merkle inclusion proofs, and registry revocation standing in milliseconds without intermediaries.',
                icon: ShieldCheck,
                accentTone: 'via-status-verified/40',
                badgeTone: 'bg-status-verified/10 text-status-verified border-status-verified/20',
                iconTone: 'group-hover:text-status-verified group-hover:bg-status-verified/10 group-hover:border-status-verified/30',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 backdrop-blur-sm p-6 shadow-xs hover:border-primary/50 hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${item.accentTone} to-transparent`}
                  aria-hidden="true"
                />
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md border ${item.badgeTone}`}>
                      {item.step}
                    </span>
                    <div className={`w-10 h-10 rounded-xl bg-muted/60 border border-border/60 flex items-center justify-center text-muted-foreground ${item.iconTone} transition-colors shadow-2xs`}>
                      <item.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-foreground tracking-tight">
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
        <section className="relative overflow-hidden rounded-3xl border border-border/90 bg-gradient-to-b from-card via-card to-card/70 p-6 sm:p-10 lg:p-12 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-8">
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            aria-hidden="true"
          />
          {/* Subtle ambient light inside closing banner */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 -z-10 aspect-[1108/300] w-[40rem] bg-gradient-to-r from-primary/15 via-sky-500/10 to-indigo-500/15 opacity-40 dark:opacity-25 blur-3xl"
            aria-hidden="true"
          />

          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Sovereign Digital Verification
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Hold a certificate to verify?
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Bring the file or its reference number. The cryptographic proof takes seconds and
              requires no account.
            </p>
          </div>
          <Button
            size="lg"
            asChild
            className="w-full sm:w-auto h-12 px-7 text-sm font-semibold shrink-0 shadow-xs hover:shadow-md active:scale-[0.985] motion-reduce:active:scale-100 gap-2"
          >
            <Link to="/verify">
              <FileCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>Check a certificate</span>
              <ArrowRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </div>
    </div>
  );
};
