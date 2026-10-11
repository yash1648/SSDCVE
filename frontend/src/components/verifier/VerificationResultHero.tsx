import React from 'react';
import {
  Check,
  X,
  BadgeCheck,
  RotateCcw,
  UserCheck,
  Award,
  Building2,
  Calendar,
  Layers,
} from 'lucide-react';
import { Button } from '../ui/button';
import { ResultSeal } from './ResultSeal';
import { GlossaryTerm } from './GlossaryTerm';
import { HashDisplay } from '../common/HashDisplay';
import type { VerificationResult, VerificationChecks } from '../../types';

export interface EnvelopeMeta {
  subjectName?: string | null;
  subjectId?: string | null;
  title?: string | null;
  type?: string | null;
}

interface VerificationResultHeroProps {
  result: VerificationResult;
  checks?: VerificationChecks;
  envelopeMeta?: EnvelopeMeta;
  onReset?: () => void;
  resetLabel?: string;
}

const CHECK_LABELS: { key: keyof VerificationChecks; label: string }[] = [
  { key: 'envelopeStructure', label: 'File envelope integrity' },
  { key: 'schemaConformance', label: 'Required details & schema' },
  { key: 'ipfsIntegrity', label: 'Decentralized storage intact' },
  { key: 'issuerSignature', label: 'Issuer digital signature' },
  { key: 'onChainAnchor', label: 'On-chain Merkle anchor' },
  { key: 'revocationStatus', label: 'Registry standing (not revoked)' },
];

const formatUtc = (value: string | null | undefined): string => {
  if (!value) return 'Not recorded';
  const d = new Date(value);
  if (isNaN(d.getTime())) return 'Not recorded';
  return `${d.toISOString().replace('T', ' ').replace(/\.\d+Z$/, '')} UTC`;
};

export const VerificationResultHero: React.FC<VerificationResultHeroProps> = ({
  result,
  checks,
  envelopeMeta,
  onReset,
  resetLabel = 'Check another',
}) => {
  const evaluated: VerificationChecks = checks ?? {
    envelopeStructure: result.status !== 'TAMPERED' || !result.reason.toLowerCase().includes('structure'),
    schemaConformance: result.status !== 'TAMPERED' || !result.reason.toLowerCase().includes('schema'),
    issuerSignature: result.status !== 'TAMPERED' && result.status !== 'NOT_FOUND',
    onChainAnchor: result.anchorVerified || result.status === 'VALID',
    revocationStatus: result.status !== 'REVOKED',
    ipfsIntegrity: result.status !== 'TAMPERED' || !result.reason.toLowerCase().includes('ipfs'),
  };

  const failed = result.status !== 'VALID';
  const contentHash =
    typeof result.claims?.contentHash === 'string' ? result.claims.contentHash : null;
  const claimsList = result.claims ? Object.entries(result.claims) : [];

  // Extract recipient / subject name from envelope metadata or claims
  const resolvedRecipient: string | null =
    envelopeMeta?.subjectName ||
    (typeof result.claims?.recipientName === 'string' ? result.claims.recipientName : null) ||
    (typeof result.claims?.studentName === 'string' ? result.claims.studentName : null) ||
    (typeof result.claims?.name === 'string' ? result.claims.name : null) ||
    (typeof result.claims?.subjectName === 'string' ? result.claims.subjectName : null) ||
    (typeof result.claims?.holderName === 'string' ? result.claims.holderName : null) ||
    null;

  const resolvedTitle: string | null =
    envelopeMeta?.title ||
    (typeof result.claims?.title === 'string' ? result.claims.title : null) ||
    (typeof result.claims?.credentialTitle === 'string' ? result.claims.credentialTitle : null) ||
    null;

  const resolvedType: string | null =
    envelopeMeta?.type ||
    (typeof result.claims?.type === 'string' ? result.claims.type : null) ||
    null;

  return (
    <div className="space-y-6">
      <div role={failed ? 'alert' : undefined}>
        <ResultSeal status={result.status} reason={result.reason} />
      </div>

      <div className="rounded-2xl border border-border/80 bg-card/95 backdrop-blur-md p-5 sm:p-6 shadow-xs space-y-5">
        {/* Optional Credential Title Header Banner */}
        {resolvedTitle && (
          <div className="pb-4 border-b border-border/60">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                {resolvedType || 'Verified Credential'}
              </span>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {result.credentialNumber}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight text-foreground">
              {resolvedTitle}
            </h2>
          </div>
        )}

        {/* Primary Subject & Issuer High-Visibility Box */}
        <div className="grid gap-4 sm:grid-cols-2 p-4 rounded-xl border border-border/80 bg-muted/20">
          {/* Recipient / Subject */}
          <div className="space-y-1">
            <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>Conferred to / Subject</span>
            </span>
            {resolvedRecipient ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base sm:text-lg font-bold text-foreground">
                  {resolvedRecipient}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-status-verified bg-status-verified/10 border border-status-verified/30 px-2 py-0.5 rounded-full">
                  <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Verified Subject
                </span>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic">
                Sovereign Holder (Protected by Selective Disclosure)
              </p>
            )}
          </div>

          {/* Issuer */}
          <div className="space-y-1">
            <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>Issued by</span>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base sm:text-lg font-bold text-foreground">
                {result.issuerName || 'Unknown issuer'}
              </span>
              {result.issuerVerified ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-status-verified bg-status-verified/10 border border-status-verified/30 px-2 py-0.5 rounded-full">
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified issuer
                </span>
              ) : (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium text-muted-foreground bg-muted border border-border">
                  Unverified issuer
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Metadata Grid */}
        <dl className="grid gap-3.5 sm:grid-cols-2 text-sm pt-1">
          <div>
            <dt className="text-xs text-muted-foreground">Credential number</dt>
            <dd className="font-mono tabular-nums font-semibold text-foreground mt-0.5">
              <span>{result.credentialNumber || 'Not recorded'}</span>
            </dd>
          </div>

          <div>
            <dt className="text-xs text-muted-foreground">Checked at</dt>
            <dd className="tabular-nums text-foreground mt-0.5">{formatUtc(result.verifiedAt)}</dd>
          </div>

          <div>
            <dt className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="w-3 h-3" aria-hidden="true" />
              <span>Valid period</span>
            </dt>
            <dd className="tabular-nums text-foreground mt-0.5">
              {formatUtc(result.issuedAt)}
              {result.expiresAt ? ` to ${formatUtc(result.expiresAt)}` : ', no expiry'}
            </dd>
          </div>

          <div>
            <dt className="text-xs text-muted-foreground">
              <GlossaryTerm term="txHash">On-chain record reference</GlossaryTerm>
            </dt>
            <dd className="mt-0.5">
              <HashDisplay value={result.anchorTxHash} truncateLength={10} />
            </dd>
          </div>

          {contentHash && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-muted-foreground">
                <GlossaryTerm term="contentHash">Certificate content fingerprint (SHA-256)</GlossaryTerm>
              </dt>
              <dd className="mt-0.5">
                <HashDisplay value={contentHash} truncateLength={12} />
              </dd>
            </div>
          )}
        </dl>

        {onReset && (
          <div className="pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onReset}
              className="gap-1.5 font-semibold active:scale-[0.985] motion-reduce:active:scale-100"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {resetLabel}
            </Button>
          </div>
        )}
      </div>

      {/* Security checks (6-point matrix) */}
      <div className="rounded-2xl border border-border/80 bg-card/95 backdrop-blur-md p-5 sm:p-6 shadow-xs">
        <h3 className="text-sm font-bold text-foreground">Security checks</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Each check explained in plain words. Hover an underlined name for its meaning.
        </p>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {CHECK_LABELS.map(({ key, label }) => {
            const passed = evaluated[key];
            return (
              <li
                key={key}
                className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-background/70 px-3.5 py-2.5"
              >
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white ${
                    passed ? 'bg-status-verified' : 'bg-status-tampered'
                  }`}
                >
                  {passed ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                </span>
                <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                  <GlossaryTerm term={key}>
                    <span className="text-xs sm:text-sm font-semibold text-foreground">{label}</span>
                  </GlossaryTerm>
                  {key === 'issuerSignature' && (
                    result.issuerVerified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-status-verified/10 px-2 py-0.5 text-[10px] font-semibold text-status-verified border border-status-verified/30">
                        <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                        Verified issuer
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground border border-border">
                        Unverified issuer
                      </span>
                    )
                  )}
                </div>
                <span className="sr-only">{passed ? 'Check passed' : 'Check failed'}</span>
                <span
                  aria-hidden="true"
                  className={`ml-auto inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold border ${
                    passed
                      ? 'bg-status-verified/10 text-status-verified border-status-verified/30'
                      : 'bg-status-tampered/10 text-status-tampered border-status-tampered/30'
                  }`}
                >
                  {passed ? 'Pass' : 'Fail'}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Details shared by the holder (Claims) */}
      <div className="rounded-2xl border border-border/80 bg-card/95 backdrop-blur-md p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-foreground">Details shared by the holder</h3>
          <Layers className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
        </div>
        {result.disclosure && (
          <p className="text-xs tabular-nums text-muted-foreground mt-0.5">
            {result.disclosure.disclosed} of {result.disclosure.total} fields shared
            {!result.disclosure.complete && ', some fields were kept private'}
          </p>
        )}
        {claimsList.length === 0 ? (
          <p className="pt-3 text-xs sm:text-sm text-muted-foreground">No extra claims were shared.</p>
        ) : (
          <dl className="mt-3.5 divide-y divide-border/60 rounded-xl border border-border/70 overflow-hidden bg-background/50">
            {claimsList.map(([key, val]) => (
              <div key={key} className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-xs sm:text-sm hover:bg-muted/30 transition-colors">
                <dt className="font-mono text-xs uppercase tracking-wide text-muted-foreground font-semibold">
                  {key}
                </dt>
                <dd className="break-all text-right font-medium text-foreground">{String(val)}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
};
