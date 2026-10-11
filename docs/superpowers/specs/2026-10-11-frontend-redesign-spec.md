# SSDCVE Frontend Redesign Specification

- **Date:** 2026-10-11
- **Status:** Approved in Chat (Architectural Path)
- **Path:** `brainstorming` (Architectural) → `writing-plans` (Next)
- **Design Philosophy:** High-End Digital Trust & FinTech (Stripe & Linear Caliber) with Emil Kowalski / Apple Micro-Interactions, Swiss Typography, and Strict Contract Fidelity.

---

## 1. Executive Summary & Objectives

The SSDCVE frontend (`frontend/`) provides public certificate verification and four role-based portals (Issuer, Holder, Verifier, Admin) backed by a frozen Spring Boot REST API (`backend/`).

This specification defines a comprehensive visual and architectural redesign elevating the application into a world-class digital trust platform. The redesign delivers:
1. **Luminous Light & Deep Slate Dark Theme System:** Hand-tuned color tokens, layered surface depths, subtle border glows, and WCAG 2.1 AAA/AA compliant contrast ratios.
2. **Distinct Immersive Public Experience:** A high-conversion landing page and public verification engine with an instant drag-and-drop verification card, real-time blockchain chain status ticker, and 6-point cryptographic proof visualization.
3. **Linear-Style Workspace Portal Shell:** A sleek, collapsible sidebar navigation system, contextual breadcrumb topbar, and high-density data tables for operational workflows.
4. **Tactile Micro-Interactions (Emil Kowalski / Apple Standards):** Responsive button and card press states (`active:scale-[0.985]`), border lighting on hover, and smooth skeleton shimmers respecting `prefers-reduced-motion`.
5. **Zero API & Test Regressions:** 100% preservation of all 33 backend endpoints, data contracts, and existing Playwright / UAT test harnesses.

---

## 2. Design System Tokens & Foundations

### 2.1 Color Tokens (`frontend/src/index.css`, `frontend/tailwind.config.js`)

#### Dark Theme (Flagship Slate / Zinc)
- `--background`: `222 47% 7%` (`#090D16` deep navy slate base)
- `--card`: `223 39% 10%` (`#10172A` elevated surface)
- `--card-foreground`: `210 40% 98%` (`#F8FAFC` ice white text)
- `--popover`: `223 39% 10%` (`#10172A`)
- `--popover-foreground`: `210 40% 98%`
- `--primary`: `199 89% 54%` (`#38BDF8` electric cobalt)
- `--primary-foreground`: `222 47% 7%` (`#090D16`)
- `--secondary`: `217 33% 17%` (`#1E293B` slate fill)
- `--secondary-foreground`: `210 40% 98%`
- `--muted`: `217 33% 15%` (`#172033`)
- `--muted-foreground`: `215 20% 65%` (`#94A3B8` 7:1+ contrast)
- `--accent`: `45 93% 47%` (`#F59E0B` amber gold)
- `--accent-foreground`: `222 47% 7%`
- `--destructive`: `0 84% 60%` (`#EF4444` crimson)
- `--destructive-foreground`: `210 40% 98%`
- `--border`: `217 33% 20%` (`rgba(255, 255, 255, 0.08)`)
- `--input`: `217 33% 20%`
- `--ring`: `199 89% 54%`
- `--status-verified`: `142 71% 45%` (`#10B981` emerald)

#### Light Theme (Luminous Pearl & Navy Ink)
- `--background`: `210 40% 98%` (`#F8FAFC` soft pearl slate base)
- `--card`: `0 0% 100%` (`#FFFFFF` pure white)
- `--card-foreground`: `222 47% 11%` (`#0F172A` deep ink text)
- `--popover`: `0 0% 100%`
- `--popover-foreground`: `222 47% 11%`
- `--primary`: `201 96% 32%` (`#0369A1` authoritative deep navy/cobalt)
- `--primary-foreground`: `0 0% 100%`
- `--secondary`: `210 40% 96%` (`#F1F5F9`)
- `--secondary-foreground`: `222 47% 11%`
- `--muted`: `210 40% 94%` (`#E2E8F0`)
- `--muted-foreground`: `215 16% 47%` (`#64748B` 4.5:1+ contrast)
- `--accent`: `38 92% 38%` (`#A16207` deep amber gold)
- `--accent-foreground`: `0 0% 100%`
- `--destructive`: `0 72% 51%` (`#DC2626` crimson)
- `--destructive-foreground`: `0 0% 100%`
- `--border`: `214 32% 91%` (`#E2E8F0`)
- `--input`: `214 32% 91%`
- `--ring`: `201 96% 32%`
- `--status-verified`: `142 76% 36%` (`#059669` forest emerald)

### 2.2 Typography Hierarchy
- **Body & Controls (`font-sans`):** `Inter`, `system-ui`, `sans-serif` with OpenType features (`font-feature-settings: "cv02", "cv03", "cv04", "cv11"`). Tight tracking on uppercase labels, section titles, and dialog titles.
- **Display & Seals (`font-display`):** `Playfair Display`, `serif` for hero headlines and official certificate seals.
- **Cryptographic & Hashes (`font-mono`):** `ui-monospace`, `monospace` for UUIDs, transaction hashes, Merkle roots, and public keys.

### 2.3 Motion & Tactile Standards
- All interactive buttons and cards implement `active:scale-[0.985]` with `transition-all duration-150 ease-out`.
- Surface hover lighting: `hover:border-primary/40` and soft elevation shift `hover:shadow-md`.
- Skeletons: Pure opacity pulse with `aria-busy="true"`.
- Strict `@media (prefers-reduced-motion: reduce)` compliance.

---

## 3. Public Architecture & Interactive Verification Hero

### 3.1 Public Shell (`frontend/src/components/layout/PublicShell.tsx`)
- Sticky frosted header: `backdrop-blur-md bg-background/80 border-b border-border/40`.
- Wordmark with ambient live status indicator (`"Registry Online · Merkle Anchored"`).
- Desktop links: `Verify Credential`, `Batch Verification`, `Chain Explorer`.
- Right utility cluster: High-contrast ThemeToggle, `Sign In`, `Create Account`.
- Quiet footer with UTC timestamp and protocol information.

### 3.2 Landing Page (`frontend/src/pages/LandingPage.tsx`)
- **Hero:** Impact headline with embedded interactive dropzone component allowing drag-and-drop JSON verification directly on `/`.
- **Live Chain Metric Strip:** Real-time count of anchored certificates and latest block timestamp with zero-CLS skeleton hydration.
- **3-Step Custody Matrix:** Visual explanation of digital signatures, Merkle anchoring, and cryptographic verification.

### 3.3 Verification Views (`PublicVerifyPage.tsx`, `VerifyByIdPage.tsx`, `BatchVerifyPage.tsx`)
- **FileDropzone & Input:** Glowing drag-over border, file size validation, instant file preview chip.
- **Verification Result Hero (`VerificationResultHero.tsx`, `ResultSeal.tsx`):**
  - **VALID:** Radiant emerald shield seal, graduate name, conferring university, degree title.
  - **REVOKED:** Amber/Crimson warning seal displaying revocation date and reason.
  - **TAMPERED:** High-contrast red alert seal highlighting cryptographic mismatch.
- **6-Point Cryptographic Inspection Matrix:**
  1. Format & Schema check
  2. Digital Signature validation
  3. Issuer Accreditation status
  4. Signing Key validity
  5. Merkle Blockchain anchor proof
  6. Revocation status check
- **Copyable Technical Chips:** One-click clipboard feedback for Content Hash, Merkle Root, and Tx Hash.

---

## 4. Linear-Style Portal AppShell & Navigation

### 4.1 Collapsible Sidebar (`frontend/src/components/layout/Sidebar.tsx`)
- **Expanded (256px):** Workspace title, active role indicator, categorized links with count badges.
- **Collapsed (64px):** Icon-only state with accessible tooltip flyouts.
- **Active Item Indicator:** Subtle primary fill (`bg-primary/10 text-primary font-medium`) with a 2px left vertical accent bar.
- **Footer:** Profile summary, role badge (`ISSUER`, `HOLDER`, `ADMIN`), toggle collapse button.

### 4.2 Workspace Topbar (`frontend/src/components/layout/Topbar.tsx`)
- Contextual breadcrumb navigation trail (`Workspace / Section / Detail`).
- Network status indicator (`"Connected :6969"`).
- Theme toggle and user profile dropdown.

### 4.3 Mobile Navigation
- Seamless slide-out off-canvas drawer on viewports `< 768px`.
- Minimum 44×44px touch target compliance.

---

## 5. Role Portals & Workflows

### 5.1 Issuer Portal (`/issuer/*`)
- **Header & Keys:** Accreditation status banner + Session Signing Keys card (`SigningKeysCard.tsx`).
- **Issuance Wizard (`IssueCredentialWizard.tsx`):**
  - Streamlined 4-step card flow (Recipient UUID, Metadata, Dynamic Claims Builder, Optional Document Attachment).
  - Post-issue success dialog with one-click Download Envelope (`.json`), Download Certificate (`.pdf`), Copy ID, and Shareable Wallet Link (`?add=<id>`).
- **Issued Registry & Revocation Console:**
  - High-density searchable data table with status filters (`ACTIVE`, `REVOKED`).
  - Revocation confirmation dialog requiring explicit reason.
  - Real-time verifications activity feed.

### 5.2 Holder Portal (`/holder/*`)
- **Tactile Digital Wallet:**
  - Styled digital credential cards with metallic sheen, institution crest, degree title, and flip-to-QR code.
  - Quick action toolbar: Download PDF, Download JSON, Selective Disclosure, Remove.
- **Selective Disclosure Studio (`SelectiveDisclosurePanel.tsx`):**
  - Toggle matrix allowing students to mask individual claims before generating shareable proof QR codes.
- **Add to Wallet Dialog (`AddToWalletModal.tsx`):**
  - Paste UUID with instant preview, supporting URL param prefill `?add=<uuid>`.

### 5.3 Admin Portal (`/admin/*`)
- **Executive Metrics Grid:** Cards for Anchored Credentials, Active Issuers, Total Verifications, and Tamper Alerts.
- **Issuer Accreditation Queue:** Table of pending institutions with idempotent verification actions (`POST /api/admin/issuers/:id/verify`).
- **User Directory & Role Promotion:** Comprehensive user listing with role promotion controls (`POST /api/admin/users/:id/promote-issuer`).
- **System Audit Log:** Live tamper-proof verification audit feed.

---

## 6. Accessibility & Verification Strategy

### 6.1 WCAG 2.1/2.2 AA Compliance
- Strict contrast checks: >4.5:1 for body copy and >3:1 for graphical elements.
- Accessible names and ARIA attributes (`aria-expanded`, `aria-busy`, `role="alert"`).
- Unbroken keyboard tab loop and visible focus rings.

### 6.2 Quality Verification Gates
- **Type Checking & Build:** `npm run build` (`tsc -b && vite build`) passing cleanly.
- **Linter:** `npm run lint` (`oxlint`) clean.
- **Reticle Verification:** Driving live browser sessions and capturing verified verdicts via Reticle MCP tools (`reticle_act_and_wait`, `reticle_assert`).
- **End-to-End Test Suite:** Running `test-uat-e2e.mjs` and all phase test scripts without regressions.
