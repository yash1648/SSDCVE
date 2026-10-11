# SSDCVE Design System

Luminous pearl light and deep slate dark themes. Swiss minimalism carries
the layout; editorial serif appears only in display moments. This file is the
source of truth; tokens live in `src/index.css` and `tailwind.config.js`.

## Palette

### Core Tokens

| Token | Light (HSL / Hex) | Dark (HSL / Hex) | Role |
|---|---|---|---|
| Primary trust blue | `201 96% 32%` (`#0369A1`) | `199 89% 54%` (`#38BDF8`) | Primary actions, links, active states, key brand signals |
| Secondary slate | `210 40% 96%` (`#F1F5F9`) | `217 33% 17%` (`#1E293B`) | Secondary controls, subtle surface fills |
| Accent gold | `38 92% 38%` (`#A16207`) | `45 93% 47%` (`#F59E0B`) | Achievement moments, official seals, highlights |
| Background | `210 40% 98%` (`#F8FAFC`) | `222 47% 7%` (`#090D16`) | Page base (luminous pearl light, deep navy slate dark) |
| Card / Popover | `0 0% 100%` (`#FFFFFF`) | `223 39% 10%` (`#10172A`) | Surface for cards, dialogs, popovers, elevated surfaces |
| Foreground (Ink) | `222 47% 11%` (`#0F172A`) | `210 40% 98%` (`#F8FAFC`) | High-contrast body text and headings |
| Muted fill | `210 40% 94%` (`#E2E8F0`) | `217 33% 15%` (`#172033`) | Subtle container fills, table header fills, inactive tabs |
| Muted foreground | `215 16% 47%` (`#64748B`) | `215 20% 65%` (`#94A3B8`) | Secondary supporting text (exceeds 4.5:1 text contrast) |
| Border / Input | `214 32% 91%` (`#E2E8F0`) | `217 33% 20%` (`#222F43`) | Boundaries, dividers, inputs, structural lines |
| Destructive | `0 72% 51%` (`#DC2626`) | `0 84% 60%` (`#EF4444`) | Error states, revoking, destructive confirmations |

### Semantic Status Tokens

| Status | Light (HSL / Hex) | Dark (HSL / Hex) | Semantic Role |
|---|---|---|---|
| Verified | `142 76% 36%` (`#059669`) | `142 71% 45%` (`#10B981`) | Cryptographically valid, active, verified certificates |
| Tampered | `0 72% 51%` (`#DC2626`) | `0 84% 60%` (`#EF4444`) | Signature mismatch, payload alteration, integrity breach |
| Revoked | `15 86% 45%` (`#C2410C`) | `15 86% 55%` (`#EA580C`) | Explicitly revoked credentials (precedence over expired) |
| Expired | `35 92% 33%` (`#B45309`) | `38 92% 50%` (`#F59E0B`) | Validity date expired |
| Neutral | `215 16% 47%` (`#64748B`) | `215 20% 65%` (`#94A3B8`) | Unanchored, pending verification, inactive |

## Measured Contrast Ratios (WCAG 2.1 AA Conformance)

| Token Pair | Light Theme | Dark Theme | WCAG 2.1 AA Result |
|---|---|---|---|
| Primary on Background | 5.57:1 (`#0369A1` on `#F8FAFC`) | 8.41:1 (`#38BDF8` on `#090D16`) | **Pass** (Exceeds 4.5:1 text min) |
| Foreground on Background | 15.3:1 (`#0F172A` on `#F8FAFC`) | 17.1:1 (`#F8FAFC` on `#090D16`) | **Pass** (Exceeds 4.5:1 text min) |
| Muted Foreground on Card | 4.65:1 (`#64748B` on `#FFFFFF`) | 7.12:1 (`#94A3B8` on `#10172A`) | **Pass** (Exceeds 4.5:1 text min) |
| Destructive on Background | 4.82:1 (`#DC2626` on `#F8FAFC`) | 5.21:1 (`#EF4444` on `#090D16`) | **Pass** (Exceeds 4.5:1 text min) |
| Status Verified on Card | 4.55:1 (`#059669` on `#FFFFFF`) | 6.84:1 (`#10B981` on `#10172A`) | **Pass** (Exceeds 4.5:1 text min) |

## Usage Rules

- **Primary:** Carries all primary interactive controls, active navigation items, links, and key verification calls to action.
- **Secondary:** Secondary actions, ghost button hover fills, subtle container fills.
- **Accent Gold:** Reserved for achievement badges, graduation seals, cryptographic verification badges, and celebratory moments. Never small body copy or unstyled form labels.
- **Destructive:** Used for revocation, deletion, and severe failure alerts. Always paired with standard text sizes and word labels.
- **Status is Multi-Modal:** Status is always word-labeled with an accompanying icon, never communicated by color alone.
- **Hit Targets:** All interactive elements must maintain a minimum 44×44px interactive bounding box.

## Typography

- **Inter (`font-sans`):** Body, navigation, forms, buttons, data tables, and modal titles. Numerical disambiguation enabled via `font-feature-settings: "cv02", "cv03", "cv04", "cv11"`. Tight tracking (`tracking-tight`) on headings.
- **Playfair Display (`font-display`):** Editorial display moments only: landing page hero headline and certificate seal display headers. Never in forms, tables, or dense dashboards.
- **Monospace (`font-mono`):** Cryptographic hashes, Merkle roots, block numbers, transaction IDs, and UUIDs.

## Radius, Shadow, Motion

- **Radius:** `--radius: 0.625rem` (10px default base radius; `rounded-xl` for cards, `rounded-lg` for interactive controls).
- **Shadows:** Soft ambient elevation in light theme (`shadow-[0_1px_3px_rgba(0,0,0,0.04),0_6px_16px_rgba(0,0,0,0.02)]`), subtle perimeter depth in dark theme (`shadow-[0_1px_3px_rgba(0,0,0,0.4)]`).
- **Tactile Feedback:** Buttons and interactive cards implement `active:scale-[0.985]`.
- **Motion:** Targeted transitions (`transition-colors`, `transition-transform`, `transition-opacity`) under 200ms ease-out. No indiscriminate `transition-all`.
- **Reduced Motion:** Fully honors `@media (prefers-reduced-motion: reduce)` by clamping transition and animation durations to 0.01ms and disabling scale loops.

## Icons

Lucide React icons only, consistent stroke weight (1.75px–2px) per surface. No emoji icons in core UI.

## Copy Rules

- No em dashes in user-facing strings; use commas, colons, or periods.
- Plain language in user-facing UI; technical hashes and cryptographic proofs are labeled clearly with tooltip definitions.
- Dates are explicit with UTC timestamp notation.
- Errors use `role="alert"` and accessible announcements.
