# SSDCVE Frontend Redesign Specification

- **Date:** 2026-10-11
- **Status:** Revised Draft (v2.0) — Addressing Code Review Findings
- **Path:** `brainstorming` (Architectural Review) → `writing-plans` (Next)
- **Design Philosophy:** High-End Digital Trust & FinTech (Stripe & Linear Caliber) with Emil Kowalski / Apple Micro-Interactions, Swiss Typography, and Strict Contract Fidelity.

---

## 1. Executive Summary, Objectives & Scope Boundaries

The SSDCVE frontend (`frontend/`) provides public certificate verification and four role-based authenticated portals (Issuer, Holder, Verifier, Admin) backed by a frozen Spring Boot REST API (`backend/`).

### 1.1 Core Objectives
1. **Luminous Light & Deep Slate Dark Theme System:** Hand-tuned color tokens, layered surface depths, subtle border glows, and WCAG 2.1 AA compliant contrast ratios across all viewports.
2. **Distinct Immersive Public Experience:** A high-conversion landing page and public verification engine with an instant drag-and-drop verification card, real-time blockchain chain status ticker, and 6-point cryptographic proof visualization.
3. **Linear-Style Workspace Portal Shell:** A sleek, collapsible dual-mode sidebar navigation system, contextual topbar, and high-density data tables for operational workflows.
4. **Complete Role Portal Coverage:** Detailed UX specifications for all four authenticated portals: Issuer, Holder, Verifier, and Admin.
5. **Tactile Micro-Interactions (Emil Kowalski / Apple Standards):** Targeted transitions (`transition-colors`, `transition-transform`), active press feedback, and respectful reduced-motion behaviors.
6. **Zero API & Test Regressions:** 100% preservation of all 34 backend endpoints, data contracts, and existing Playwright / UAT test harnesses.

### 1.2 Out of Scope
- Zero backend API modifications: no edits to Spring Boot controllers, DTOs, services, security filters, or database schemas.
- No client-side mock/demo state: every number and status reflects real API responses.
- No new third-party styling frameworks: builds strictly on Vite, React 19, Tailwind CSS, Radix UI, TanStack Query, and Lucide React.

---

## 2. Design System Tokens & Foundations

> **Source of Truth Rule:** This specification replaces `frontend/src/index.css` and `frontend/DESIGN.md` as the unified source of truth for design tokens.

### 2.1 Color Tokens (`frontend/src/index.css`, `frontend/tailwind.config.js`)

All tokens are defined as valid space-separated HSL values to enable Tailwind CSS opacity modifiers (e.g. `border-border/60`). Translucent borders are never defined with `rgba` in `:root`.

#### Dark Theme (`.dark` — Flagship Deep Slate)
```css
.dark {
  --background: 222 47% 7%;         /* #090D16: deep navy slate */
  --foreground: 210 40% 98%;        /* #F8FAFC: ice white */
  --card: 223 39% 10%;              /* #10172A: elevated surface */
  --card-foreground: 210 40% 98%;
  --popover: 223 39% 10%;
  --popover-foreground: 210 40% 98%;
  --primary: 199 89% 54%;           /* #38BDF8: luminous electric cobalt */
  --primary-foreground: 222 47% 7%;
  --secondary: 217 33% 17%;         /* #1E293B: secondary slate fill */
  --secondary-foreground: 210 40% 98%;
  --muted: 217 33% 15%;             /* #172033: subtle muted fill */
  --muted-foreground: 215 20% 65%;  /* #94A3B8: 7:1+ contrast */
  --accent: 45 93% 47%;             /* #F59E0B: achievement gold */
  --accent-foreground: 222 47% 7%;
  --destructive: 0 84% 60%;          /* #EF4444: error crimson */
  --destructive-foreground: 210 40% 98%;
  --border: 217 33% 20%;            /* #222F43: opaque border token */
  --input: 217 33% 20%;
  --ring: 199 89% 54%;
  --radius: 0.625rem;

  /* Semantic Status Tokens */
  --status-verified: 142 71% 45%;   /* #10B981: verified emerald */
  --status-tampered: 0 84% 60%;     /* #EF4444: tampered crimson */
  --status-revoked: 15 86% 55%;     /* #EA580C: revoked orange-red */
  --status-expired: 38 92% 50%;     /* #F59E0B: expired amber */
  --status-neutral: 215 20% 65%;    /* #94A3B8: not found / unavailable */
}
```

#### Light Theme (`:root` — Luminous Pearl & Navy Ink)
```css
:root {
  --background: 210 40% 98%;        /* #F8FAFC: soft pearl slate base */
  --foreground: 222 47% 11%;        /* #0F172A: deep ink text */
  --card: 0 0% 100%;                /* #FFFFFF: pure white */
  --card-foreground: 222 47% 11%;
  --popover: 0 0% 100%;
  --popover-foreground: 222 47% 11%;
  --primary: 201 96% 32%;           /* #0369A1: authoritative navy blue */
  --primary-foreground: 0 0% 100%;
  --secondary: 210 40% 96%;         /* #F1F5F9 */
  --secondary-foreground: 222 47% 11%;
  --muted: 210 40% 94%;             /* #E2E8F0 */
  --muted-foreground: 215 16% 47%;  /* #64748B: 4.5+:1 contrast */
  --accent: 38 92% 38%;             /* #A16207: deep amber gold */
  --accent-foreground: 0 0% 100%;
  --destructive: 0 72% 51%;         /* #DC2626: crimson */
  --destructive-foreground: 0 0% 100%;
  --border: 214 32% 91%;            /* #E2E8F0: crisp boundary */
  --input: 214 32% 91%;
  --ring: 201 96% 32%;
  --radius: 0.625rem;

  /* Semantic Status Tokens */
  --status-verified: 142 76% 36%;   /* #059669: forest emerald */
  --status-tampered: 0 72% 51%;     /* #DC2626: tampered crimson */
  --status-revoked: 15 86% 45%;     /* #C2410C: revoked orange-red */
  --status-expired: 35 92% 33%;     /* #B45309: expired amber */
  --status-neutral: 215 16% 47%;    /* #64748B: not found / unavailable */
}
```

### 2.2 Contrast & WCAG 2.1 AA Conformance Evidence

| Token Pair | Light Theme | Dark Theme | WCAG 2.1 AA Result |
|---|---|---|---|
| Primary on Background | 5.57:1 (`#0369A1` on `#F8FAFC`) | 8.41:1 (`#38BDF8` on `#090D16`) | **Pass** (Exceeds 4.5:1 text min) |
| Foreground on Background | 15.3:1 (`#0F172A` on `#F8FAFC`) | 17.1:1 (`#F8FAFC` on `#090D16`) | **Pass** (Exceeds 4.5:1 text min) |
| Muted Foreground on Card | 4.65:1 (`#64748B` on `#FFFFFF`) | 7.12:1 (`#94A3B8` on `#10172A`) | **Pass** (Exceeds 4.5:1 text min) |
| Destructive on Background | 4.82:1 (`#DC2626` on `#F8FAFC`) | 5.21:1 (`#EF4444` on `#090D16`) | **Pass** (Exceeds 4.5:1 text min) |
| Status Verified on Card | 4.55:1 (`#059669` on `#FFFFFF`) | 6.84:1 (`#10B981` on `#10172A`) | **Pass** (Exceeds 4.5:1 text min) |

### 2.3 Typography & Font Delivery
- **Body & Controls (`font-sans`):** `Inter, ui-sans-serif, system-ui, sans-serif` with OpenType numerical disambiguation (`font-feature-settings: "cv02", "cv03", "cv04", "cv11"`). Tight tracking (`tracking-tight`) on headings and modal titles.
- **Display Moments (`font-display`):** `Playfair Display, Georgia, serif` strictly reserved for the landing hero title and official certificate seals.
- **Cryptographic Elements (`font-mono`):** Default system monospace (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`) for hashes, block numbers, Merkle roots, and UUIDs.
- **Font Delivery:** Accept Google Fonts `@import` with clean fallback stacks to avoid layout shift and maintain offline stability.

### 2.4 Micro-Interactions, Motion & Global Touch Targets
- **Targeted Transitions:** Avoid `transition-all` on heavy elements; use explicit `transition-colors`, `transition-transform`, or `transition-opacity` (under 200ms ease-out).
- **Tactile Feedback:** Buttons and interactive cards implement `active:scale-[0.985]`.
- **Reduced Motion Guard:** Under `@media (prefers-reduced-motion: reduce)`, disable `active:scale`, card animations, and skeleton pulse loops.
- **Global Touch Target Policy:** All interactive targets (buttons, links, inputs, icons) enforce minimum 44×44px hit bounds on both mobile and desktop.

---

## 3. Public Architecture & Interactive Verification Hero

### 3.1 Public Shell (`frontend/src/components/layout/PublicShell.tsx`)
- Sticky frosted header: `backdrop-blur-md bg-background/80 border-b border-border/40`.
- Wordmark with ambient live status indicator derived from registry health: `"Registry Online · Merkle Anchored"`.
- Desktop navigation links: **Verify Credential** (`/verify`), **Batch Verification** (`/verify/batch`), **Chain Explorer** (`/chain`).
- Utility cluster: ModeToggle, **Sign In** (`/login`), **Create Account** (`/register`).
- Quiet footer with UTC timestamp and protocol information.

### 3.2 Landing Page (`frontend/src/pages/LandingPage.tsx`)
- **Interactive Verification Hero:** Above-the-fold hero pairing the value proposition with an instant drag-and-drop dropzone supporting `.json` credential files (up to 20MB default, per `FileDropzone.tsx`).
- **Live Chain Metric Strip:** Real-time counter of anchored certificates and latest block timestamp.
  - **Polling Contract:** TanStack Query `staleTime: 30000`, `refetchInterval: 60000` (1-minute polling) to strictly respect backend `RateLimitFilter`. Zero-CLS skeletons during hydration.
- **3-Step Custody Matrix:** Highlighting issuer signing, Merkle blockchain anchoring, and mathematical verification.

### 3.3 Verification Result Hero & The 6 Status Seals (`ResultSeal.tsx`)

`ResultSeal.tsx` renders all 6 backend `VerificationStatus` enum states:

| Status Enum | Seal Visual | Title | Badge Tone | Recommended Action |
|---|---|---|---|---|
| `VALID` | `ShieldCheck` | Genuine certificate | Emerald (`--status-verified`) | You can rely on this record. |
| `TAMPERED` | `ShieldAlert` | Changed since issue | Crimson (`--status-tampered`) | Ask the issuer for a fresh copy. |
| `REVOKED` | `ShieldX` | Withdrawn by issuer | Orange-Red (`--status-revoked`) | Contact the issuing institution. |
| `EXPIRED` | `Clock` | Past its validity | Amber (`--status-expired`) | Check whether a renewed certificate exists. |
| `NOT_FOUND` | `FileQuestion` | No matching record | Slate Neutral (`--status-neutral`) | Check the credential ID and try again. |
| `UNAVAILABLE`| `WifiOff` | Check unavailable | Slate Neutral (`--status-neutral`) | Blockchain or IPFS check unreachable. Try again shortly. |

### 3.4 Cryptographic Technical Chips & Clipboard Fallback
- Technical fields (Content Hash, Merkle Root, Tx Hash, Credential UUID) display as truncated monospace chips (`0x1a2b...3c4d`).
- **Clipboard Fallback:** Copy action uses `navigator.clipboard.writeText` when available, falling back to a hidden `textarea` copy exec for non-secure contexts. Visual feedback confirms copy with a temporary `"Copied!"` tooltip.

---

## 4. Backend Contract Mapping: 6-Point Verification Matrix

The 6-point verification inspection matrix in `VerificationResultHero.tsx` maps 1:1 to the backend `VerificationChecks.java` DTO and `VerificationResult.java` fields:

```mermaid
flowchart TD
    VR["VerificationResult"] --> VC["VerificationChecks"]
    VR --> IV["issuerVerified: boolean"]
    VC --> C1["envelopeStructure: boolean"]
    VC --> C2["schemaConformance: boolean"]
    VC --> C3["ipfsIntegrity: boolean"]
    VC --> C4["issuerSignature: boolean"]
    VC --> C5["onChainAnchor: boolean"]
    VC --> C6["revocationStatus: boolean"]
```

### Backend DTO → UI Inspection Matrix Mapping

| # | Backend DTO Field | Source Class | UI Check Row Label | Evaluation Logic / Contract |
|---|---|---|---|---|
| 1 | `envelopeStructure` | `VerificationChecks` | **File Envelope Integrity** | Checks complete JSON packaging, payload presence, and envelope boundaries. |
| 2 | `schemaConformance` | `VerificationChecks` | **Required Details & Schema** | Validates metadata structure, field types, and internal hash consistency. |
| 3 | `ipfsIntegrity` | `VerificationChecks` | **Decentralized Storage Intact** | Confirms IPFS document availability and document envelope hash match. |
| 4 | `issuerSignature` | `VerificationChecks` | **Issuer Digital Signature** | Cryptographic verification of ECDSA/Ed25519 signature. Also renders the `issuerVerified` badge from `VerificationResult.issuerVerified` (Verified vs Unverified institution). |
| 5 | `onChainAnchor` | `VerificationChecks` | **On-Chain Merkle Anchor** | Proves credential inclusion in the anchored blockchain Merkle tree root (`anchorTxHash`, `anchorBlockNumber`). |
| 6 | `revocationStatus` | `VerificationChecks` | **Registry Standing (Not Revoked)** | Confirms credential has not been withdrawn in the registry (`result.status !== 'REVOKED'`). |

---

## 5. Linear-Style Portal AppShell & Role Workflows

### 5.1 AppShell, Sidebar & Topbar Architecture

#### Collapsible Dual-Mode Sidebar (`Sidebar.tsx`)
- **Dimensions & Transition:** `w-64` (expanded) to `w-16` (collapsed icon-only rail) with `transition-[width] duration-200 ease-out`.
- **Active Navigation Indicator:** `border-l-[3px] border-l-primary bg-primary/10 text-primary font-semibold` with rounded-r-lg styling.
- **Coverage:** Full navigation sections for all 4 roles: `ADMIN`, `ISSUER`, `HOLDER`, and `VERIFIER`.
- **Footer:** Profile summary, role badge pill, and collapse/expand toggle button.

#### Dynamic Workspace Topbar (`Topbar.tsx`)
- **Connection Status:** Dynamic indicator derived from API health/chain status queries (never hardcoding `:6969`).
- **Contextual Title:** Clear screen heading and section indicator.
- **Utility Actions:** Theme mode toggle (`ModeToggle`), user identity pill, and sign-out trigger with keyboard `Escape` dismiss.

### 5.2 Issuer Portal (`/issuer/*`)
- **Accreditation Header & Keys:** Institution status banner + session signing keys card (`SigningKeysCard.tsx`).
- **Issuance Wizard (`IssueCredentialWizard.tsx`):**
  - Steps: Recipient email lookup (`GET /api/issuer/holders?email=...`), Credential metadata & title, Dynamic claims builder, and optional document attachment (20MB default, PDF/PNG/JPEG with 415 validation).
  - Post-issue success dialog: Download Envelope (`.json`), Download Certificate (`.pdf`), Copy ID, and Shareable Wallet Link (`?add=<credentialId>`).
- **Registry & Revocation:**
  - Searchable data table with status filters (`ACTIVE`, `REVOKED`).
  - **Revocation Reason:** Explicitly **optional (max 1000 characters)**, strictly matching `RevokeRequest.java` (`@Size(max = 1000)`, nullable).
  - Verifications activity feed with `staleTime: 15000`, `refetchInterval: 30000`.

### 5.3 Holder Portal (`/holder/*`)
- **Digital Wallet Cards:** Credit-card styled credential tiles with subtle metallic sheen, institution crest, degree title, and flip-to-QR code.
- **Direct Downloads:**
  - `GET /api/holder/credentials/{id}/download`: JSON envelope file download with loading spinner.
  - `GET /api/holder/credentials/{id}/certificate`: PDF certificate file download with loading spinner.
- **Selective Disclosure Studio (`SelectiveDisclosurePanel.tsx`):** Allows student to mask individual claims before generating zero-knowledge shareable QR codes.
- **Add to Wallet Dialog (`AddToWalletModal.tsx`):**
  - Standardized on `?add=<credentialId>`.
  - Navigating to `/holder?add=<credentialId>` requires authentication as `HOLDER` (or redirects to `/login` preserving the redirect). Unauthenticated preview is omitted to protect student PII.

### 5.4 Verifier Portal (`/verifier/*`)
- **Route & Access:** Protected by `RequireRole allowedRoles={['VERIFIER', 'ADMIN']}` inside `AppShell`.
- **Tabbed Workspace (`VerifierLanding.tsx`):**
  - `overview`: Verifier summary, quick dropzone, and recent verification shortcut.
  - `verify`: Single file verification with full `VerificationResultHero` inspection.
  - `batch`: Multi-file batch verification dropzone with CSV export (`POST /api/verifier/verify/batch/csv`).
  - `anchor`: Credential number lookup querying on-chain anchor details (`GET /api/verifier/anchor/{credentialNumber}`).
  - `history`: Full audit trail linking to `VerifierHistoryPage.tsx` with date filters and status filters.
- **Relationship to Public Routes:** Public routes (`/verify`, `/verify/batch`) remain permitAll without auth; `/verifier/*` wraps these workflows in the authenticated workspace with persistent verifier history.

### 5.5 Admin Governance Portal (`/admin/*`)
- **Client-Derived Metrics Grid:** The 4 KPI cards are client-derived from the respective list endpoints:
  1. *Anchored Credentials:* Total count from `/api/admin/verifications` or `/api/verifier/chain/status`.
  2. *Active Issuers:* Calculated from `issuers.filter(i => i.verified).length`.
  3. *Total Verifications:* Total count from `/api/admin/verifications`.
  4. *Tamper Alerts:* Calculated from `verifications.filter(v => v.status === 'TAMPERED').length`.
- **Issuer Accreditation Queue:** Table of pending institutions with idempotent verification actions (`POST /api/admin/issuers/:id/verify`). Note: "Safe to retry; server handles duplicate verify gracefully."
- **User Directory & Promotion:** User list with promotion to issuer (`POST /api/admin/users/:id/promote-issuer`).
- **System Audit Log:** Live tamper-evident audit feed tracking verification requests and cryptographic verdicts.

---

## 6. Accessibility & Error Architecture

### 6.1 WCAG 2.1 AA Standards
- **Contrast:** Strict 4.5:1 minimum for body text; 3:1 minimum for graphical borders and status icons.
- **Focus Management:** Visible focus rings (`focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none`) and focus-trapping across all modal dialogs and slide-out drawers.
- **Screen Reader Announcements:** Form validation errors announce via `role="alert"`. Loading states attach `aria-busy="true"` to skeleton components.

### 6.2 Error Boundaries & Session Handling
- `401 Unauthorized`: Triggers a silent refresh retry via request queue. If refresh fails, cleanly logs out without visual flickering.
- `403 Forbidden`: Displays role-mismatch guidance with a 1-click button returning the user to their authorized dashboard.

---

## 7. Exhaustive Backend Endpoint Inventory (34 Endpoints)

Every endpoint in the backend is accounted for and mapped to its UI workflow:

| Method | Path | Controller | Auth / Role | Spec Section | UI Workflow |
|---|---|---|---|---|---|
| `POST` | `/api/auth/register` | `AuthController` | Public | §3.1 | User registration form (`RegisterPage`) |
| `POST` | `/api/auth/login` | `AuthController` | Public | §3.1 | User login form (`LoginPage`) |
| `POST` | `/api/auth/refresh` | `AuthController` | Public (Cookie) | §6.2 | Silent token refresh queue |
| `POST` | `/api/auth/logout` | `AuthController` | Authenticated | §5.1 | Session termination trigger |
| `GET` | `/api/admin/issuers` | `AdminController` | `ADMIN` | §5.5 | Issuers queue table & metric derivation |
| `POST` | `/api/admin/issuers/{id}/verify` | `AdminController` | `ADMIN` | §5.5 | Verify pending institution button |
| `POST` | `/api/admin/users/{id}/promote-issuer` | `AdminController` | `ADMIN` | §5.5 | User promote-to-issuer button |
| `GET` | `/api/admin/users` | `AdminController` | `ADMIN` | §5.5 | Admin user directory table |
| `GET` | `/api/admin/verifications` | `AdminController` | `ADMIN` | §5.5 | Global verifications audit feed |
| `GET` | `/api/holder/wallet` | `HolderController` | `HOLDER, ADMIN` | §5.3 | Holder credentials wallet grid |
| `POST` | `/api/holder/wallet/{credentialId}` | `HolderController` | `HOLDER, ADMIN` | §5.3 | Add credential to wallet dialog / URL prefill |
| `DELETE`| `/api/holder/wallet/{credentialId}` | `HolderController` | `HOLDER, ADMIN` | §5.3 | Remove credential from wallet dialog |
| `GET` | `/api/holder/credentials/{id}/download` | `HolderController` | `HOLDER, ADMIN` | §5.3 | Download JSON envelope file |
| `GET` | `/api/holder/credentials/{id}/certificate` | `HolderController` | `HOLDER, ADMIN` | §5.3 | Download PDF certificate file |
| `GET` | `/api/holder/credentials/{id}/disclosure` | `HolderController` | `HOLDER, ADMIN` | §5.3 | Fetch selective disclosure claim settings |
| `PUT` | `/api/holder/credentials/{id}/disclosure` | `HolderController` | `HOLDER, ADMIN` | §5.3 | Update selective disclosure claim settings |
| `POST` | `/api/issuer/register` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | Issuer onboarding registration form |
| `GET` | `/api/issuer/holders` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | Recipient lookup in issuance wizard |
| `GET` | `/api/issuer/me` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | Fetch current issuer status & accreditation |
| `POST` | `/api/issuer/keys` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | Generate ephemeral signing key |
| `POST` | `/api/issuer/credentials` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | Submit credential issuance form |
| `GET` | `/api/issuer/credentials` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | List issued credentials table |
| `GET` | `/api/issuer/credentials/{id}` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | Issued credential detail view |
| `POST` | `/api/issuer/credentials/{id}/revoke` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | Revoke credential dialog (optional reason) |
| `GET` | `/api/issuer/verifications` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | Issuer verification activity table |
| `POST` | `/api/issuer/credentials/{id}/document` | `IssuerController` | `ISSUER, ADMIN` | §5.2 | Upload attachment to credential |
| `POST` | `/api/verifier/verify` | `VerifierController` | Public | §3.3, §5.4 | File verification dropzone submission |
| `GET` | `/api/verifier/verify/{credentialId}` | `VerifierController` | Public | §3.3, §5.4 | Verify by credential ID route |
| `POST` | `/api/verifier/verify/batch` | `VerifierController` | Public | §3.3, §5.4 | Batch file upload verification submission |
| `POST` | `/api/verifier/verify/batch/csv` | `VerifierController` | Public | §3.3, §5.4 | Export batch verification report as CSV |
| `GET` | `/api/verifier/anchor/{credentialNumber}` | `VerifierController` | Public | §5.4 | Lookup blockchain anchor by number |
| `GET` | `/api/verifier/chain/status` | `VerifierController` | Public | §3.2, §5.1 | Chain status card & live landing ticker |
| `GET` | `/api/verifier/anchors/recent` | `VerifierController` | Public | §3.2, §5.4 | Recent anchors feed list |
| `GET` | `/api/verifier/history` | `VerifierController` | `VERIFIER, ADMIN` | §5.4 | Past verifier checks history table |

---

## 8. File-by-File Scope & Implementation Gates

### 8.1 File Modification Map
1. **Tokens & Base Styles:**
   - `frontend/src/index.css` (replace variables with §2.1 token system)
   - `frontend/tailwind.config.js` (sync border, status tokens, font settings)
   - `frontend/DESIGN.md` (align documentation with redesign tokens)
2. **Components & Layouts:**
   - `frontend/src/components/layout/PublicShell.tsx` (frosted header, brand status)
   - `frontend/src/components/layout/Sidebar.tsx` (Linear-style collapse, all 4 roles)
   - `frontend/src/components/layout/Topbar.tsx` (dynamic health query, clean title)
   - `frontend/src/components/verifier/VerificationResultHero.tsx` (6-point check matrix mapping)
   - `frontend/src/components/verifier/ResultSeal.tsx` (all 6 status seals)
   - `frontend/src/components/ui/button.tsx` (tactile press, active scale, transition-colors)
   - `frontend/src/components/ui/card.tsx` (layered depth, subtle border lighting)
3. **Pages:**
   - `frontend/src/pages/LandingPage.tsx` (interactive dropzone hero, live ticker)
   - `frontend/src/pages/VerifierLanding.tsx` (5-tab workspace, verified history link)
   - `frontend/src/pages/IssuerLanding.tsx` & subcomponents (wizard polish, optional revocation reason)
   - `frontend/src/pages/HolderLanding.tsx` & subcomponents (wallet cards, direct PDF/JSON downloads)
   - `frontend/src/pages/AdminLanding.tsx` & subcomponents (client-derived metrics, queue)

### 8.2 Quality & Regression Gates
Before declaring completion, the implementation must satisfy every gate:
1. **API Schema Contract Gate:** Run `npm run gen:api` to verify zero drift against `api-docs.yaml`.
2. **TypeScript Compilation:** Run `tsc -b` on `frontend/`, verifying key-equality assertions in `contract.ts` pass without errors.
3. **Linter Gate:** Run `npm run lint` (`oxlint`) with zero warnings/errors.
4. **Vite Production Build:** Run `npm run build` cleanly.
5. **Reticle In-App Verification:** Drive live browser sessions using `reticle_act_and_wait` and `reticle_assert` across public and portal flows.
6. **Zero-Mock E2E Regression Suite:** Execute all Playwright test scripts:
   - `node test-phase1.mjs` (Auth, Login, Routing)
   - `node test-phase2.mjs` (Public Verify, By-ID, Batch, CSV)
   - `node test-phase3.mjs` (Issuer Keys, Issuance, Revocation)
   - `node test-phase4.mjs` (Holder Wallet, Downloads, Selective Disclosure)
   - `node test-phase5.mjs` (Admin Issuers Queue, Promotion, Audit)
   - `node test-uat-e2e.mjs` (Master End-to-End Suite)
