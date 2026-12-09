# SSDCVE Application Flow & Module Screenshot Gallery

This directory contains high-definition (Retina 2x, 1440×900) screenshots of the **SSDCVE (Decentralized Credential Verification Engine)** running end-to-end against live Spring Boot, PostgreSQL, IPFS, and EVM/Anvil smart contract infrastructure.

---

## Directory Organization

```
docs/assets/screenshots/
├── 01-landing-and-public/      # Landing page, EVM ledger explorer, public verification flows
├── 02-auth-and-access/         # Authentication, registration, 401 Unauthorized, 403 Forbidden, 404
├── 03-holder-portal/           # Student / Holder wallet, credentials, QR sharing, selective disclosure
├── 04-issuer-portal/           # University registrar console, Ed25519 signing keys, issuance wizard, revocation
├── 05-verifier-portal/         # Verifier workspace, audit history, batch verification, anchor lookup
└── 06-admin-portal/            # System administration, KPI charts, institution approvals, user directory
```

---

## Module 01: Landing & Public Verification Flows

| Screenshot | Description | Flow State |
|:---|:---|:---:|
| [`01-landing-page-hero.png`](./01-landing-and-public/01-landing-page-hero.png) | Landing page hero with primary trust blue gradient, interactive Quick Check verification card, and live on-chain certificate counter. | Public |
| [`02-landing-page-features.png`](./01-landing-and-public/02-landing-page-features.png) | Feature grid highlighting cryptographic immutability, Ed25519 digital signatures, and IPFS distributed storage. | Public |
| [`03-landing-page-tech-stack-footer.png`](./01-landing-and-public/03-landing-page-tech-stack-footer.png) | Technology architecture showcase (EVM Calldata, IPFS Kubo, Spring Boot 3, React 18) and platform navigation footer. | Public |
| [`04-chain-status-explorer.png`](./01-landing-and-public/04-chain-status-explorer.png) | Distributed Ledger Explorer (`/chain`) displaying real-time Anvil EVM status, smart contract address, latest blocks, and recent calldata anchor events. | Public |
| [`05-public-verify-upload.png`](./01-landing-and-public/05-public-verify-upload.png) | Public verification upload dropzone (`/verify`) supporting drag-and-drop of signed envelope JSON files. | Public |
| [`06-public-verify-result-valid.png`](./01-landing-and-public/06-public-verify-result-valid.png) | Verification result for an authentic certificate: displays green `VALID` badge, official seal, verified issuer check, claims list, and on-chain block receipt. | Public |
| [`07-public-verify-result-tampered.png`](./01-landing-and-public/07-public-verify-result-tampered.png) | Verification result for a tampered credential: displays red `TAMPERED` warning ("Changed since issue") and cryptographic payload hash mismatch failure reason. | Public |
| [`08-public-verify-result-revoked.png`](./01-landing-and-public/08-public-verify-result-revoked.png) | Verification result for a revoked credential: displays amber `REVOKED` badge ("Withdrawn by issuer"), disciplinary action reason, and revocation timestamp. | Public |
| [`09-batch-verify-flow.png`](./01-landing-and-public/09-batch-verify-flow.png) | Batch verification interface (`/verify/batch`) for multi-file upload, processing summary, and CSV export. | Public |
| [`10-verify-by-id-direct.png`](./01-landing-and-public/10-verify-by-id-direct.png) | Direct URL verification (`/verify/:credentialId`) accessible by scanning credential QR codes or direct reference lookup. | Public |

---

## Module 02: Authentication & Access Control (RBAC)

| Screenshot | Description | Flow State |
|:---|:---|:---:|
| [`01-login-screen.png`](./02-auth-and-access/01-login-screen.png) | Clean credential sign-in screen (`/login`) with email/password authentication. | Auth |
| [`02-login-error-401.png`](./02-auth-and-access/02-login-error-401.png) | Authentication failure screen displaying HTTP 401 "Incorrect email or password" error alert banner. | Error (401) |
| [`03-register-screen.png`](./02-auth-and-access/03-register-screen.png) | Account registration form (`/register`) with full name, email, password strength criteria, and default `HOLDER` role assignment. | Registration |
| [`04-register-success-modal.png`](./02-auth-and-access/04-register-success-modal.png) | Registration success dialog confirming account creation with direct "Proceed to Login" action. | Success |
| [`05-access-denied-403-screen.png`](./02-auth-and-access/05-access-denied-403-screen.png) | RBAC boundary screen (HTTP 403 Forbidden) rendered when an unauthorized persona attempts to access a protected portal route. | Error (403) |
| [`06-not-found-404-screen.png`](./02-auth-and-access/06-not-found-404-screen.png) | Branded 404 Not Found error screen with return navigation for non-existent system routes. | Error (404) |

---

## Module 03: Holder Portal (Student / Graduate)

| Screenshot | Description | Flow State |
|:---|:---|:---:|
| [`01-holder-wallet-dashboard.png`](./03-holder-portal/01-holder-wallet-dashboard.png) | Student wallet dashboard (`/holder`) displaying issued credential cards, graduation majors, issuance timestamps, and quick action controls. | Holder |
| [`02-add-to-wallet-input.png`](./03-holder-portal/02-add-to-wallet-input.png) | "Add Credential" input facilitating manual import of degree certificates by credential UUID into the sovereign wallet. | Holder |
| [`03-credential-detail-modal.png`](./03-holder-portal/03-credential-detail-modal.png) | Detailed modal inspector presenting full academic transcript claims, institutional signature algorithm, and blockchain anchor hash. | Holder |
| [`04-download-files-modal.png`](./03-holder-portal/04-download-files-modal.png) | Credential files download dialog providing native export of the cryptographic `.json` envelope and official certificate PDF. | Holder |
| [`05-selective-disclosure-privacy.png`](./03-holder-portal/05-selective-disclosure-privacy.png) | Privacy preservation panel enabling the graduate to toggle visibility on individual claims (e.g., GPA, honors) prior to third-party sharing. | Holder |
| [`06-qr-code-share-modal.png`](./03-holder-portal/06-qr-code-share-modal.png) | Real-time QR code generator encoding direct `/verify/:id` verification link for instant mobile scanning and employer verification. | Holder |

---

## Module 04: Issuer Portal (Registrar & University Staff)

| Screenshot | Description | Flow State |
|:---|:---|:---:|
| [`01-issuer-dashboard-overview.png`](./04-issuer-portal/01-issuer-dashboard-overview.png) | Institutional issuer console (`/issuer`) featuring accredited institution details and "Verified Institution" trust badge. | Issuer |
| [`02-signing-keys-management.png`](./04-issuer-portal/02-signing-keys-management.png) | Cryptographic signing key management card (`/issuer/keys`) detailing active Ed25519 key ID, public key, and key generation action. | Issuer |
| [`03-issue-wizard-lookup-student.png`](./04-issuer-portal/03-issue-wizard-lookup-student.png) | Step 1 of Credential Issuance Wizard (`/issuer/credentials/new`): Student lookup by exact email verifying recipient identity. | Issuer |
| [`04-issue-wizard-fill-details.png`](./04-issuer-portal/04-issue-wizard-fill-details.png) | Step 2 of Credential Issuance Wizard: Custom degree title entry, credential type selection, and dynamic academic claim attributes. | Issuer |
| [`05-issue-credential-success.png`](./04-issuer-portal/05-issue-credential-success.png) | Step 3: Issuance success notification displaying the generated credential number (`SSD-CVE-2026-XXXXXX`) and on-chain anchoring block number. | Issuer |
| [`06-issued-credentials-registry.png`](./04-issuer-portal/06-issued-credentials-registry.png) | Institutional credential registry table (`/issuer/credentials`) listing all issued certificates with status badges (ACTIVE, REVOKED) and timestamps. | Issuer |
| [`07-credential-detail-attach-doc.png`](./04-issuer-portal/07-credential-detail-attach-doc.png) | Credential inspector modal providing supporting document attachment dropzone (PDF/PNG/JPEG) with IPFS CID anchoring. | Issuer |
| [`08-revoke-credential-dialog.png`](./04-issuer-portal/08-revoke-credential-dialog.png) | Irreversible credential revocation dialog with optional justification prompt (e.g. "Academic Misconduct Disciplinary Action"). | Issuer |
| [`09-issuer-verifications-activity.png`](./04-issuer-portal/09-issuer-verifications-activity.png) | Live audit ledger (`/issuer/verifications`) recording verification requests performed on credentials issued by this institution. | Issuer |

---

## Module 05: Verifier Portal (Enterprise & Employer)

| Screenshot | Description | Flow State |
|:---|:---|:---:|
| [`01-verifier-workspace-home.png`](./05-verifier-portal/01-verifier-workspace-home.png) | Authenticated verifier home (`/verifier`) featuring distributed ledger monitoring card, recent anchors stream, and lookup bar. | Verifier |
| [`02-verifier-audit-history.png`](./05-verifier-portal/02-verifier-audit-history.png) | Verification audit history page (`/verifier/history`) showing chronological checks performed with status pills, dates, and direct links. | Verifier |
| [`03-batch-verification-tab.png`](./05-verifier-portal/03-batch-verification-tab.png) | Multi-certificate batch verification workspace (`/verifier/batch`) for concurrent enterprise verification. | Verifier |
| [`04-anchor-lookup-section.png`](./05-verifier-portal/04-anchor-lookup-section.png) | On-chain anchor lookup utility (`/verifier/anchor`) for inspecting raw EVM transactions and cryptographic calldata hashes. | Verifier |

---

## Module 06: Admin Portal (System Administration)

| Screenshot | Description | Flow State |
|:---|:---|:---:|
| [`01-admin-overview-kpis-charts.png`](./06-admin-portal/01-admin-overview-kpis-charts.png) | Platform administrative overview (`/admin`) displaying high-level KPI cards (Total Users, Registered Issuers, Credentials Issued, Verifications) and trend charts. | Admin |
| [`02-issuers-queue-pending-approval.png`](./06-admin-portal/02-issuers-queue-pending-approval.png) | Institutional accreditation queue (`/admin/issuers`) highlighting pending universities (e.g., R.C. Patel Institute Of Technology) with one-click verification action. | Admin |
| [`03-user-directory-management.png`](./06-admin-portal/03-user-directory-management.png) | System user directory table (`/admin/users`) with role filtering, full names, emails, and promotion triggers. | Admin |
| [`04-user-promotion-action.png`](./06-admin-portal/04-user-promotion-action.png) | Role transition control allowing administrators to promote standard `HOLDER` student accounts to verified `ISSUER` registrar privileges. | Admin |
| [`05-global-verifications-audit.png`](./06-admin-portal/05-global-verifications-audit.png) | Cross-tenant verification ledger (`/admin/verifications`) maintaining a permanent audit trail of all verification queries across the platform. | Admin |
