# SSDCVE Frontend Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the entire SSDCVE frontend into a Stripe/Linear-caliber digital trust application with luminous light and deep slate dark themes, an interactive public verification hero, a collapsible Linear-style portal shell, tactile micro-interactions, and 100% backend contract fidelity across all 34 endpoints.

**Architecture:** The redesign preserves the React 19 + Vite + TypeScript + Tailwind stack and all existing route structures. It replaces CSS tokens with an HSL variable system, upgrades UI primitives with targeted micro-interactions, transforms public pages into an interactive verification engine, polishes the 4-role portal AppShell, and validates end-to-end against the frozen Spring Boot backend without regressions.

**Tech Stack:** React 19, Vite, TypeScript 6.0, Tailwind CSS 3.4, TanStack Query 5, Radix UI primitives, Lucide React, Zod, Sonner, Playwright test harness.

**Spec:** [`docs/superpowers/specs/2026-10-11-frontend-redesign-spec.md`](file:///home/grim/Projects/SSDCVE/docs/superpowers/specs/2026-10-11-frontend-redesign-spec.md)

## Global Constraints
- Backend is frozen: zero edits to Spring Boot controllers, services, security filters, or database schemas.
- Contract fidelity: all 34 endpoints preserved 1:1; `contract.ts` compile-time equality assertions must pass.
- No client-side mock/demo state: all values and counts are backed by live API responses.
- WCAG 2.1 AA conformance: minimum 4.5:1 text contrast on light and dark surfaces, 44×44px interactive bounds globally.
- Reduced motion: all layout shifts, card transforms, and pulse animations must respect `@media (prefers-reduced-motion: reduce)`.
- Targeted transitions: use `transition-colors`, `transition-transform`, and `transition-opacity` under 200ms ease-out (no indiscriminate `transition-all` on dense layouts).

---

### Task 1: Design System Tokens & Base Styles (Dual-Theme Foundations)

**Files:**
- Modify: `frontend/src/index.css`
- Modify: `frontend/tailwind.config.js`
- Modify: `frontend/DESIGN.md`

**Interfaces:**
- Consumes: Existing Tailwind CSS setup and Google Fonts imports.
- Produces: Normalized CSS custom properties for `:root` and `.dark` (HSL format), semantic status variables (`--status-verified`, `--status-tampered`, `--status-revoked`, `--status-expired`, `--status-neutral`), and aligned `DESIGN.md`.

- [ ] **Step 1: Check existing token definitions in `index.css` and `tailwind.config.js`**
Run: `npm --prefix frontend run lint` to verify clean initial baseline.

- [ ] **Step 2: Update `frontend/src/index.css` with spec §2.1 token definitions**
Replace CSS variables in `:root` and `.dark` with the HSL color palette:
  - Dark: background `222 47% 7%`, card `223 39% 10%`, primary `199 89% 54%`, border `217 33% 20%`, status tokens.
  - Light: background `210 40% 98%`, card `0 0% 100%`, primary `201 96% 32%`, border `214 32% 91%`, status tokens.
  - Add explicit `@media (prefers-reduced-motion: reduce)` rule disabling active scales and continuous animations.

- [ ] **Step 3: Update `frontend/tailwind.config.js` to register status color utilities**
Add semantic colors to `theme.extend.colors`:
```javascript
status: {
  verified: 'hsl(var(--status-verified))',
  tampered: 'hsl(var(--status-tampered))',
  revoked: 'hsl(var(--status-revoked))',
  expired: 'hsl(var(--status-expired))',
  neutral: 'hsl(var(--status-neutral))',
}
```

- [ ] **Step 4: Update `frontend/DESIGN.md` to reflect the redesign tokens**
Document the updated color palette, contrast ratios, and token usage rules.

- [ ] **Step 5: Verify build passes with updated tokens**
Run: `npm --prefix frontend run build`
Expected: `tsc -b && vite build` exits 0.

- [ ] **Step 6: Commit**
```bash
git add frontend/src/index.css frontend/tailwind.config.js frontend/DESIGN.md
git commit -m "style: upgrade design system tokens to luminous light and deep slate dark"
```

---

### Task 2: Core Tactile UI Primitives & Interactive Enhancements

**Files:**
- Modify: `frontend/src/components/ui/button.tsx`
- Modify: `frontend/src/components/ui/card.tsx`
- Modify: `frontend/src/components/common/StatusBadge.tsx`
- Modify: `frontend/src/components/common/VerificationStatusBadge.tsx`

**Interfaces:**
- Consumes: Theme tokens from Task 1.
- Produces: Polished Button component with `active:scale-[0.985]`, accessible focus ring (`focus-visible:ring-2 focus-visible:ring-primary`), Card with subtle border highlight and ambient elevation, and semantic StatusBadge variants.

- [ ] **Step 1: Inspect `frontend/src/components/ui/button.tsx` and `card.tsx`**
Review current class variance authority (CVA) variants and focus ring definitions.

- [ ] **Step 2: Upgrade `button.tsx` with tactile micro-interactions**
Replace `transition-all` with targeted `transition-colors active:scale-[0.985] motion-reduce:active:scale-100`. Ensure default height and touch bounds meet 44×44px (`min-h-[44px]`).

- [ ] **Step 3: Upgrade `card.tsx` with layered surface depth**
Refine card surface styling: `bg-card text-card-foreground rounded-xl border border-border/80 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_6px_16px_rgba(0,0,0,0.02)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.4)]`.

- [ ] **Step 4: Upgrade `StatusBadge.tsx` and `VerificationStatusBadge.tsx`**
Use semantic status colors (`text-status-verified border-status-verified/30 bg-status-verified/10`, etc.) ensuring 4.5:1 text contrast and clear word labels.

- [ ] **Step 5: Verify component build and linting**
Run: `npm --prefix frontend run build && npm --prefix frontend run lint`
Expected: Clean pass with zero errors.

- [ ] **Step 6: Commit**
```bash
git add frontend/src/components/ui/button.tsx frontend/src/components/ui/card.tsx frontend/src/components/common/StatusBadge.tsx frontend/src/components/common/VerificationStatusBadge.tsx
git commit -m "feat(ui): add tactile press states, border depth, and semantic status badges"
```

---

### Task 3: Public Shell & Sticky Frosted Navigation

**Files:**
- Modify: `frontend/src/components/layout/PublicShell.tsx`
- Modify: `frontend/src/components/common/Navbar.tsx`

**Interfaces:**
- Consumes: `useAuth` hook, ModeToggle component.
- Produces: Sticky frosted header with `backdrop-blur-md bg-background/80 border-b border-border/40`, ambient registry status pulse, clean links to `/verify`, `/verify/batch`, `/chain`, and quiet UTC footer.

- [ ] **Step 1: Inspect existing `PublicShell.tsx` and `Navbar.tsx`**
Identify current header classes, navigation links, and footer markup.

- [ ] **Step 2: Modernize `Navbar.tsx` and `PublicShell.tsx`**
Update header styling:
  - Sticky header with `backdrop-blur-md bg-background/80 border-b border-border/40`.
  - Brand mark with subtle pulse chip (`"Registry Online · Merkle Anchored"`).
  - Navigation links: "Verify Single" (`/verify`), "Batch Verification" (`/verify/batch`), "Chain Explorer" (`/chain`).
  - Auth cluster: ModeToggle, "Sign in" (`/login`), "Create account" (`/register`).
  - Mobile hamburger drawer preserving touch targets (`min-h-[44px] min-w-[44px]`).
  - Quiet footer with explicit UTC timestamp format.

- [ ] **Step 3: Run Phase 1 routing & auth test to ensure no regression**
Run: `node frontend/test-phase1.mjs`
Expected: Phase 1 tests pass (auth, login, role routing).

- [ ] **Step 4: Commit**
```bash
git add frontend/src/components/layout/PublicShell.tsx frontend/src/components/common/Navbar.tsx
git commit -m "feat(layout): modernize PublicShell with frosted header and ambient status pulse"
```

---

### Task 4: Interactive Verification Hero & Landing Page Upgrade

**Files:**
- Modify: `frontend/src/pages/LandingPage.tsx`
- Modify: `frontend/src/components/verifier/ChainStatusCard.tsx`
- Modify: `frontend/src/components/verifier/RecentAnchorsList.tsx`

**Interfaces:**
- Consumes: `verifierApi.getChainStatus`, `verifierApi.getRecentAnchors`.
- Produces: High-conversion landing page with above-the-fold instant dropzone (`FileDropzone.tsx`, default 20MB bound), live chain metric ticker (`staleTime: 30000`, `refetchInterval: 60000`), and zero-CLS skeleton hydration.

- [ ] **Step 1: Inspect `frontend/src/pages/LandingPage.tsx`**
Review current hero layout and TanStack Query usage.

- [ ] **Step 2: Add interactive verification dropzone hero to `LandingPage.tsx`**
Embed `FileDropzone` in a prominent card container right in the hero section:
  - Supports dragging a `.json` credential file or clicking to upload.
  - On file drop, immediately navigates to `/verify` with the selected file state or triggers verification.
  - Includes a direct text input for manual Credential ID lookup navigating to `/verify/:credentialId`.

- [ ] **Step 3: Polish live chain status ticker and recent anchors feed**
Configure TanStack Query options:
```typescript
queryKey: ['chain-status'],
queryFn: verifierApi.getChainStatus,
staleTime: 30000,
refetchInterval: 60000, // Safe 1-minute polling respecting backend rate limit
```
Add sleek tabular numeral display and smooth opacity shimmer skeletons during loading.

- [ ] **Step 4: Test landing page rendering and build**
Run: `npm --prefix frontend run build`
Expected: TypeScript and Vite build pass cleanly.

- [ ] **Step 5: Commit**
```bash
git add frontend/src/pages/LandingPage.tsx frontend/src/components/verifier/ChainStatusCard.tsx frontend/src/components/verifier/RecentAnchorsList.tsx
git commit -m "feat(landing): add interactive dropzone hero and live chain ticker"
```

---

### Task 5: Cryptographic Result Seals & 6-Point Inspection Matrix

**Files:**
- Modify: `frontend/src/components/verifier/ResultSeal.tsx`
- Modify: `frontend/src/components/verifier/VerificationResultHero.tsx`
- Modify: `frontend/src/components/common/HashDisplay.tsx`

**Interfaces:**
- Consumes: `VerificationResult`, `VerificationChecks` (from `frontend/src/types/verifier.ts`).
- Produces: All 6 `VerificationStatus` seals (`VALID`, `TAMPERED`, `REVOKED`, `EXPIRED`, `NOT_FOUND`, `UNAVAILABLE`), 6-point inspection matrix mapping 1:1 to `VerificationChecks.java`, `issuerVerified` institution badge, and clipboard copy fallback.

- [ ] **Step 1: Inspect `ResultSeal.tsx` and `VerificationResultHero.tsx`**
Verify the 6 statuses in `ResultSeal` and check row keys in `VerificationResultHero`.

- [ ] **Step 2: Refine `ResultSeal.tsx` with high-impact seals**
Elevate seal designs for all 6 statuses:
  - `VALID`: `ShieldCheck`, luminous emerald background and border, "Genuine certificate", "You can rely on this record."
  - `TAMPERED`: `ShieldAlert`, crimson tone, "Changed since issue", "Ask the issuer for a fresh copy."
  - `REVOKED`: `ShieldX`, orange-red tone, "Withdrawn by issuer", "Contact the issuing institution."
  - `EXPIRED`: `Clock`, amber tone, "Past its validity", "Ask whether a renewal exists."
  - `NOT_FOUND`: `FileQuestion`, neutral slate tone, "No matching record", "Check the credential ID and try again."
  - `UNAVAILABLE`: `WifiOff`, neutral slate tone, "Check unavailable", "Try again shortly."

- [ ] **Step 3: Update `VerificationResultHero.tsx` 6-point matrix mapping**
Ensure inspection matrix displays the 6 exact rows:
  1. `envelopeStructure`: "File Envelope Integrity"
  2. `schemaConformance`: "Required Details & Schema"
  3. `ipfsIntegrity`: "Decentralized Storage Intact"
  4. `issuerSignature`: "Issuer Digital Signature" (paired with `issuerVerified` badge)
  5. `onChainAnchor`: "On-Chain Merkle Anchor"
  6. `revocationStatus`: "Registry Standing (Not Revoked)"

- [ ] **Step 4: Add clipboard fallback to `HashDisplay.tsx`**
Implement `navigator.clipboard.writeText` with invisible `textarea` fallback for non-secure contexts, providing visual "Copied!" feedback.

- [ ] **Step 5: Run Phase 2 verification tests**
Run: `node frontend/test-phase2.mjs`
Expected: Public verify, verify by ID, batch verify, and seals pass without regressions.

- [ ] **Step 6: Commit**
```bash
git add frontend/src/components/verifier/ResultSeal.tsx frontend/src/components/verifier/VerificationResultHero.tsx frontend/src/components/common/HashDisplay.tsx
git commit -m "feat(verifier): polish 6 status seals, 6-point check matrix, and hash chips"
```

---

### Task 6: Linear-Style AppShell, Collapsible Sidebar & Dynamic Topbar

**Files:**
- Modify: `frontend/src/components/layout/Sidebar.tsx`
- Modify: `frontend/src/components/layout/Topbar.tsx`
- Modify: `frontend/src/components/layout/AppShell.tsx`

**Interfaces:**
- Consumes: `useAuth` hook, role state (`ADMIN`, `ISSUER`, `HOLDER`, `VERIFIER`).
- Produces: Collapsible sidebar rail (`w-64` to `w-16`) with `border-l-[3px]` active accent, dynamic topbar health status (no hardcoded `:6969`), and 44×44px interactive bounds.

- [ ] **Step 1: Inspect `Sidebar.tsx` and `Topbar.tsx`**
Examine existing state management and nav links across the 4 roles.

- [ ] **Step 2: Upgrade `Sidebar.tsx` to Linear-style rail**
  - Smooth width transition `transition-[width] duration-200 ease-out`.
  - Expanded mode (w-64): Clean workspace header, section headers with tracking-wider typography, and count chips.
  - Collapsed mode (w-16): Icon-only rail with tooltips.
  - Active item: `border-l-[3px] border-l-primary bg-primary/10 text-primary font-semibold rounded-r-lg`.
  - Ensure all 4 roles (`ADMIN`, `ISSUER`, `HOLDER`, `VERIFIER`) have crisp navigation groupings.
  - Footer: Profile summary, role badge, and collapse toggle button.

- [ ] **Step 3: Upgrade `Topbar.tsx` with dynamic status query**
  - Remove any hardcoded port strings.
  - Query registry connectivity dynamically or display clean status indicator (`"Registry Active"`).
  - Include title heading, ModeToggle, and user dropdown menu with keyboard `Escape` dismiss.

- [ ] **Step 4: Verify layout build and linting**
Run: `npm --prefix frontend run build && npm --prefix frontend run lint`
Expected: Zero build or lint errors.

- [ ] **Step 5: Commit**
```bash
git add frontend/src/components/layout/Sidebar.tsx frontend/src/components/layout/Topbar.tsx frontend/src/components/layout/AppShell.tsx
git commit -m "feat(layout): upgrade AppShell to Linear-style collapsible sidebar and dynamic topbar"
```

---

### Task 7: Issuer Portal & Issuance Wizard Polish

**Files:**
- Modify: `frontend/src/pages/IssuerLanding.tsx`
- Modify: `frontend/src/components/issuer/IssueCredentialWizard.tsx`
- Modify: `frontend/src/components/issuer/IssuerCredentialDetail.tsx`

**Interfaces:**
- Consumes: `issuerApi` methods (`getMe`, `createKeys`, `issueCredential`, `revokeCredential`, `attachDocument`, `getVerifications`).
- Produces: Recipient email lookup (`GET /api/issuer/holders?email=...`), dynamic claims builder, document attachment (`POST /api/issuer/credentials/{id}/document`, PDF/PNG/JPEG, 415 validation), optional revocation reason (max 1000 chars), and post-issuance success dialog.

- [ ] **Step 1: Inspect `IssueCredentialWizard.tsx` and `IssuerCredentialDetail.tsx`**
Check form field definitions, document attachment submission, and revocation modal.

- [ ] **Step 2: Polish `IssueCredentialWizard.tsx`**
  - Step 1: Recipient email lookup with debounced query.
  - Step 2: Credential metadata (Title, Type).
  - Step 3: Dynamic Key-Value claims builder with clean add/remove rows.
  - Step 4: Document attachment dropzone accepting `application/pdf`, `image/png`, `image/jpeg` up to 20MB, submitting via `POST /api/issuer/credentials/{id}/document`.
  - Post-issue modal: Instant actions for Copy ID, Download Signed Envelope (`.json`), Download Certificate (`.pdf`), and prefilled wallet share link (`/holder?add=<credentialId>`).

- [ ] **Step 3: Update `IssuerCredentialDetail.tsx` revocation modal**
Make the revocation reason input explicitly **optional (max 1000 characters)**, matching `RevokeRequest.java`. Display clear warning regarding permanent Merkle revocation.

- [ ] **Step 4: Run Phase 3 Issuer test suite**
Run: `node frontend/test-phase3.mjs`
Expected: Issuer onboarding, keys, issuance, revocation, and activity pass.

- [ ] **Step 5: Commit**
```bash
git add frontend/src/pages/IssuerLanding.tsx frontend/src/components/issuer/IssueCredentialWizard.tsx frontend/src/components/issuer/IssuerCredentialDetail.tsx
git commit -m "feat(issuer): polish issuance wizard, optional revocation reason, and document attachment"
```

---

### Task 8: Holder Portal & Digital Wallet Experience

**Files:**
- Modify: `frontend/src/pages/HolderLanding.tsx`
- Modify: `frontend/src/components/holder/AddToWalletModal.tsx`
- Modify: `frontend/src/components/holder/HolderCredentialDetail.tsx`
- Modify: `frontend/src/components/holder/SelectiveDisclosurePanel.tsx`

**Interfaces:**
- Consumes: `holderApi` methods (`getWallet`, `addToWallet`, `removeFromWallet`, `downloadEnvelope`, `downloadCertificate`, `getDisclosure`, `setDisclosure`).
- Produces: Tactile digital credential cards, flip-to-QR code modal, direct JSON/PDF downloads with loading feedback, and authenticated `?add=<credentialId>` handling.

- [ ] **Step 1: Inspect `HolderLanding.tsx` and holder components**
Review wallet card rendering, QR code generation, and download handlers.

- [ ] **Step 2: Elevate wallet cards in `HolderLanding.tsx`**
Add tactile card styling with subtle metallic sheen, issuer crest, credential title, recipient name, and quick action bar (View Details, QR Code, Download).

- [ ] **Step 3: Polish direct downloads and `AddToWalletModal.tsx`**
  - Wire download buttons to `holderApi.downloadEnvelope(id)` (`GET /api/holder/credentials/{id}/download`) and `holderApi.downloadCertificate(id)` (`GET /api/holder/credentials/{id}/certificate`) with loading spinners.
  - In `AddToWalletModal.tsx`, support prefilled `?add=<credentialId>` query parameter with preview confirmation before submitting.

- [ ] **Step 4: Polish `SelectiveDisclosurePanel.tsx`**
Ensure toggle switches clearly display which claims will be visible vs hidden in the generated verification QR code.

- [ ] **Step 5: Run Phase 4 Holder test suite**
Run: `node frontend/test-phase4.mjs`
Expected: Holder wallet, downloads, selective disclosure, and QR generation pass.

- [ ] **Step 6: Commit**
```bash
git add frontend/src/pages/HolderLanding.tsx frontend/src/components/holder/AddToWalletModal.tsx frontend/src/components/holder/HolderCredentialDetail.tsx frontend/src/components/holder/SelectiveDisclosurePanel.tsx
git commit -m "feat(holder): elevate wallet cards, QR code modal, and direct certificate downloads"
```

---

### Task 9: Verifier Portal & Historical Audit Workspace

**Files:**
- Modify: `frontend/src/pages/VerifierLanding.tsx`
- Modify: `frontend/src/pages/VerifierHistoryPage.tsx`
- Modify: `frontend/src/components/verifier/BatchResultSideSheet.tsx`

**Interfaces:**
- Consumes: `verifierApi` methods (`verifyFile`, `verifyBatch`, `exportBatchCsv`, `lookupAnchor`, `getHistory`).
- Produces: 5-tab verifier workspace (`overview`, `verify`, `batch`, `anchor`, `history`), CSV report export, and filterable history table.

- [ ] **Step 1: Inspect `VerifierLanding.tsx` and `VerifierHistoryPage.tsx`**
Review URL tab synchronization (`tabFromPath`) and history table rendering.

- [ ] **Step 2: Elevate `VerifierLanding.tsx` tabbed workspace**
Ensure all 5 tabs (`overview`, `verify`, `batch`, `anchor`, `history`) provide high-density layouts:
  - `overview`: Quick dropzone, recent anchors summary, and verification stats.
  - `verify`: Single verification hero with full 6-point matrix.
  - `batch`: Multi-file dropzone with summary progress and CSV export trigger (`POST /api/verifier/verify/batch/csv`).
  - `anchor`: Merkle anchor lookup by credential number.
  - `history`: Link/embedded history table.

- [ ] **Step 3: Polish `VerifierHistoryPage.tsx` and `BatchResultSideSheet.tsx`**
Refine search input, status filters (`VALID`, `TAMPERED`, `REVOKED`), date sorting, and slide-over side sheet.

- [ ] **Step 4: Run Phase 2 tests and build check**
Run: `node frontend/test-phase2.mjs && npm --prefix frontend run build`
Expected: Clean pass with zero errors.

- [ ] **Step 5: Commit**
```bash
git add frontend/src/pages/VerifierLanding.tsx frontend/src/pages/VerifierHistoryPage.tsx frontend/src/components/verifier/BatchResultSideSheet.tsx
git commit -m "feat(verifier): polish 5-tab workspace, CSV export, and history audit table"
```

---

### Task 10: Admin Governance Dashboard & Metric Synthesis

**Files:**
- Modify: `frontend/src/pages/AdminLanding.tsx`
- Modify: `frontend/src/components/admin/AdminStatsCards.tsx`
- Modify: `frontend/src/components/admin/IssuersTable.tsx`
- Modify: `frontend/src/components/admin/UsersTable.tsx`
- Modify: `frontend/src/components/admin/VerificationsAuditTable.tsx`

**Interfaces:**
- Consumes: `adminApi` methods (`listIssuers`, `verifyIssuer`, `promoteIssuer`, `listUsers`, `listVerifications`).
- Produces: Client-derived KPI metrics, safe-retry institution verification, user promotion, and global verification audit feed.

- [ ] **Step 1: Inspect `AdminLanding.tsx` and admin components**
Review KPI derivations from list responses and action handlers.

- [ ] **Step 2: Upgrade `AdminStatsCards.tsx` with client-derived metrics**
Derive the 4 KPI cards:
  - Anchored Credentials: total verifications count from `listVerifications`.
  - Active Issuers: `issuers.filter(i => i.verified).length`.
  - Total Verifications: `verifications.length`.
  - Tamper Alerts: `verifications.filter(v => v.status === 'TAMPERED').length`.
Display cards with subtle border highlights and sparkline indicators.

- [ ] **Step 3: Polish `IssuersTable.tsx` and `UsersTable.tsx`**
Refine action buttons for "Verify Issuer" (`POST /api/admin/issuers/:id/verify`) and "Promote to Issuer" (`POST /api/admin/users/:id/promote-issuer`), with clear loading states and toast notifications.

- [ ] **Step 4: Run Phase 5 Admin test suite**
Run: `node frontend/test-phase5.mjs`
Expected: Admin overview, issuers queue, user promotion, and audit tables pass.

- [ ] **Step 5: Commit**
```bash
git add frontend/src/pages/AdminLanding.tsx frontend/src/components/admin/AdminStatsCards.tsx frontend/src/components/admin/IssuersTable.tsx frontend/src/components/admin/UsersTable.tsx frontend/src/components/admin/VerificationsAuditTable.tsx
git commit -m "feat(admin): polish executive KPI cards, issuer queue, and user directory"
```

---

### Task 11: End-to-End Master Regression, Contract Alignment & Reticle Verification

**Files:**
- Run/Verify: `frontend/src/lib/contract.ts`
- Run/Verify: `frontend/test-uat-e2e.mjs`
- Modify: `frontend/UAT-CHECKLIST.md`

**Interfaces:**
- Consumes: Live backend API and complete frontend build.
- Produces: Signed-off `UAT-CHECKLIST.md` proving zero regressions across all 34 endpoints and verified live verdicts.

- [ ] **Step 1: Run API Schema generation to verify zero drift**
Run: `npm --prefix frontend run gen:api`
Expected: `src/lib/schema.ts` matches `api-docs.yaml` with zero diff.

- [ ] **Step 2: Run TypeScript compile-time type equality checks**
Run: `npm --prefix frontend run build`
Expected: `tsc -b` validates `src/lib/contract.ts` key-equality assertions and Vite build exits 0.

- [ ] **Step 3: Run Oxlint linter check**
Run: `npm --prefix frontend run lint`
Expected: Zero errors and zero warnings.

- [ ] **Step 4: Execute master zero-mock Playwright E2E suite**
Run: `node frontend/test-uat-e2e.mjs`
Expected: 100% of master E2E test assertions pass across full registration, login, issuance, wallet, verification, revocation, and admin promotion cycles.

- [ ] **Step 5: Update `frontend/UAT-CHECKLIST.md` with verification proofs**
Document passed test runs, build stats, and conformance evidence.

- [ ] **Step 6: Commit**
```bash
git add frontend/UAT-CHECKLIST.md
git commit -m "chore(test): record successful E2E verification across redesigned frontend"
```
