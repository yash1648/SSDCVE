# SSD-CVE: System Architecture Diagrams

> Source of truth: the running code (`backend/`, `frontend/`, `docker-compose.yml`, Flyway `V1–V10`).
> Each diagram is given in both **Mermaid** and **PlantUML**.

**Stack in one line:** React 18 + Vite SPA → Spring Boot 3.5 (Java 21) REST API → PostgreSQL 16
(+ Flyway), with IPFS/Kubo for document storage and a local Anvil EVM chain for credential anchors.

---

## 1. System Architecture — Mermaid

```mermaid
flowchart TB

  %% ===================== CLIENT =====================
  subgraph Client["Browser — React 18 + Vite SPA"]
    direction TB
    subgraph PublicShell["Public Shell (no auth)"]
      P1["Landing"]
      P2["Verify: upload / verify-by-ID"]
      P3["Batch verify + CSV"]
      P4["Chain explorer"]
      P5["Login / Register"]
    end
    subgraph PortalShell["Portal Shell (RequireAuth + RequireRole)"]
      I1["Issuer portal"]
      H1["Holder wallet"]
      V1["Verifier history"]
      A1["Admin console"]
    end
    subgraph FEInfra["SPA infrastructure"]
      RTR["React Router v6"]
      RQ["TanStack Query cache"]
      AX["Axios client<br/>in-memory access token (never localStorage)"]
    end
  end

  %% ===================== BACKEND =====================
  subgraph Backend["Spring Boot 3.5 — Java 21 — :6969"]
    direction TB

    subgraph SecChain["Security chain (stateless)"]
      RLF["RateLimitFilter"]
      JWF["JwtFilter (Bearer)"]
      SEC["SecurityConfig<br/>RBAC + CSP/HSTS + 401/403"]
    end

    subgraph Ctrl["REST controllers"]
      AUTH_C["AuthController<br/>/api/auth"]
      ISS_C["IssuerController<br/>/api/issuer"]
      HOLD_C["HolderController<br/>/api/holder"]
      VER_C["VerifierController<br/>/api/verifier"]
      ADM_C["AdminController<br/>/api/admin"]
      GEH["GlobalExceptionHandler"]
    end

    subgraph Svc["Service layer"]
      AUTH_S["AuthService"]
      JWT["JwtUtil"]
      ISS_S["IssuerService"]
      IKEY_S["IssuerKeyService"]
      CRED_S["CredentialService"]
      REV_S["RevocationService"]
      VER_S["VerificationService"]
      BATCH_S["BatchVerificationService"]
      HIST_S["VerificationHistoryService"]
      HOLD_S["HolderService"]
      ADM_S["AdminService"]
      PDF_S["CertificatePdfService"]
    end

    subgraph Core["Crypto / canonical / integration adapters"]
      CAN["CanonicalizationService<br/>deterministic JSON"]
      CRY["CryptoService<br/>SHA-256 + Ed25519 (JCA)"]
      KST["KeyStoreService<br/>PKCS12"]
      IPF["IpfsService<br/>Kubo HTTP API"]
      BCA["BlockchainAnchorService<br/>JSON-RPC eth_sendTransaction"]
    end

    subgraph Persist["Persistence"]
      REPO["Spring Data JPA repositories"]
      FLY["Flyway migrations V1–V10"]
    end
  end

  %% ===================== INFRA =====================
  subgraph Infra["Docker Compose"]
    PG[("PostgreSQL 16<br/>:5432")]
    IPFSD[("IPFS / Kubo v0.36<br/>:5001")]
    ANV[("Anvil EVM dev chain<br/>:8545")]
  end

  %% ---------- client → backend ----------
  Client -->|"HTTPS /api/** JSON + multipart"| RLF
  RLF --> JWF --> SEC --> Ctrl

  %% ---------- controller → service ----------
  AUTH_C --> AUTH_S
  AUTH_S --> JWT
  ISS_C --> ISS_S
  ISS_S --> IKEY_S
  ISS_S --> CRED_S
  ISS_S --> REV_S
  HOLD_C --> HOLD_S
  VER_C --> VER_S
  VER_C --> BATCH_S
  VER_C --> HIST_S
  ADM_C --> ADM_S

  %% ---------- service → core ----------
  CRED_S --> CAN
  CRED_S --> CRY
  CRED_S --> KST
  CRED_S --> IPF
  ISS_S --> BCA
  VER_S --> CAN
  VER_S --> CRY
  VER_S --> IPF
  VER_S --> BCA
  HOLD_S --> IPF
  HOLD_S --> PDF_S
  BATCH_S --> VER_S
  BATCH_S --> HIST_S

  %% ---------- persistence ----------
  Svc --> REPO
  REPO --> PG
  FLY --> PG

  %% ---------- external integrations ----------
  IPF -->|"HTTP :5001"| IPFSD
  BCA -->|"JSON-RPC :8545"| ANV
```

---

## 2. System Architecture — PlantUML

```plantuml
@startuml SSDCVE-System-Architecture
!theme plain
skinparam componentStyle rectangle
skinparam packageStyle rectangle
left to right direction

title SSDCVE (CertiChain) — System Architecture

package "Browser — React 18 + Vite SPA" as FE {

  package "Public Shell (no auth)" {
    [Landing] as FE_LAND
    [Verify: upload / by-ID] as FE_VERIFY
    [Batch verify + CSV] as FE_BATCH
    [Chain explorer] as FE_CHAIN
    [Login / Register] as FE_AUTH_UI
  }

  package "Portal Shell (RequireAuth + RequireRole)" {
    [Issuer portal] as FE_ISSUER
    [Holder wallet] as FE_HOLDER
    [Verifier history] as FE_HIST
    [Admin console] as FE_ADMIN
  }

  [React Router v6] as FE_ROUTER
  [TanStack Query cache] as FE_QUERY
  [Axios client\nin-memory token, never localStorage] as FE_API
}

package "Spring Boot 3.5 — Java 21 (:6969)" as BE {

  package "Security chain (stateless)" {
    [RateLimitFilter] as SEC_RL
    [JwtFilter (Bearer)] as SEC_JWT
    [SecurityConfig\nRBAC + CSP/HSTS + 401/403] as SEC_CFG
  }

  package "REST controllers" {
    [AuthController\n/api/auth] as CTRL_AUTH
    [IssuerController\n/api/issuer] as CTRL_ISS
    [HolderController\n/api/holder] as CTRL_HOLD
    [VerifierController\n/api/verifier] as CTRL_VER
    [AdminController\n/api/admin] as CTRL_ADM
    [GlobalExceptionHandler] as CTRL_ERR
  }

  package "Service layer" {
    [AuthService] as SVC_AUTH
    [JwtUtil] as SVC_JWT
    [IssuerService] as SVC_ISS
    [IssuerKeyService] as SVC_IKEY
    [CredentialService] as SVC_CRED
    [RevocationService] as SVC_REV
    [VerificationService] as SVC_VER
    [BatchVerificationService] as SVC_BATCH
    [VerificationHistoryService] as SVC_HIST
    [HolderService] as SVC_HOLD
    [AdminService] as SVC_ADM
    [CertificatePdfService] as SVC_PDF
  }

  package "Crypto / canonical / integration adapters" {
    [CanonicalizationService\ndeterministic JSON] as CORE_CAN
    [CryptoService\nSHA-256 + Ed25519 (JCA)] as CORE_CRY
    [KeyStoreService\nPKCS12] as CORE_KST
    [IpfsService\nKubo HTTP API] as CORE_IPFS
    [BlockchainAnchorService\nJSON-RPC] as CORE_BCA
  }

  package "Persistence" {
    [Spring Data JPA repositories] as CORE_REPO
  }
}

cloud "External infrastructure (Docker Compose)" as INFRA {
  database "PostgreSQL 16\n:5432" as PG
  database "IPFS / Kubo v0.36\n:5001" as IPFSD
  database "Anvil EVM dev chain\n:8545" as ANV
}

' ---------- client -> backend ----------
FE_API --> SEC_RL : "HTTPS /api/**\nJSON + multipart"
SEC_RL --> SEC_JWT
SEC_JWT --> SEC_CFG
SEC_CFG --> CTRL_AUTH
SEC_CFG --> CTRL_ISS
SEC_CFG --> CTRL_HOLD
SEC_CFG --> CTRL_VER
SEC_CFG --> CTRL_ADM

' ---------- controller -> service ----------
CTRL_AUTH --> SVC_AUTH
SVC_AUTH --> SVC_JWT
CTRL_ISS  --> SVC_ISS
SVC_ISS   --> SVC_IKEY
SVC_ISS   --> SVC_CRED
SVC_ISS   --> SVC_REV
CTRL_HOLD --> SVC_HOLD
CTRL_VER  --> SVC_VER
CTRL_VER  --> SVC_BATCH
CTRL_VER  --> SVC_HIST
CTRL_ADM  --> SVC_ADM

' ---------- service -> core ----------
SVC_CRED  --> CORE_CAN
SVC_CRED  --> CORE_CRY
SVC_CRED  --> CORE_KST
SVC_CRED  --> CORE_IPFS
SVC_ISS   --> CORE_BCA
SVC_VER   --> CORE_CAN
SVC_VER   --> CORE_CRY
SVC_VER   --> CORE_IPFS
SVC_VER   --> CORE_BCA
SVC_HOLD  --> CORE_IPFS
SVC_HOLD  --> SVC_PDF
SVC_BATCH --> SVC_VER
SVC_BATCH --> SVC_HIST

' ---------- persistence ----------
SVC_AUTH  --> CORE_REPO
SVC_ISS   --> CORE_REPO
SVC_CRED  --> CORE_REPO
SVC_VER   --> CORE_REPO
SVC_HOLD  --> CORE_REPO
SVC_ADM   --> CORE_REPO
CORE_REPO --> PG

' ---------- integrations ----------
CORE_IPFS --> IPFSD : "HTTP :5001"
CORE_BCA  --> ANV    : "JSON-RPC :8545"

@enduml
```

---

## 3. Deployment — Mermaid

```mermaid
flowchart LR
  U["User / Browser"] -->|"http://localhost:5173 (dev)"| FE["Vite dev server<br/>React SPA"]
  FE -->|"/api proxy → :6969"| BE["Spring Boot API<br/>:6969"]
  BE -->|"JDBC :5432"| PG[("PostgreSQL 16")]
  BE -->|"HTTP :5001"| IPFS[("IPFS / Kubo")]
  BE -->|"JSON-RPC :8545"| ANV[("Anvil EVM")]
  subgraph Docker["docker-compose"]
    PG
    IPFS
    ANV
  end
```

## 4. Deployment — PlantUML

```plantuml
@startuml SSDCVE-Deployment
!theme plain
skinparam componentStyle rectangle
left to right direction
title SSDCVE — Deployment (dev)

actor "User / Browser" as U
node "Vite dev server :5173\nReact SPA" as FE
node "Spring Boot API :6969" as BE

node "docker-compose" as DC {
  database "PostgreSQL 16 :5432" as PG
  database "IPFS / Kubo :5001" as IPFS
  database "Anvil EVM :8545" as ANV
}

U --> FE
FE --> BE : "/api proxy"
BE --> PG   : "JDBC"
BE --> IPFS : "HTTP"
BE --> ANV  : "JSON-RPC"

@enduml
```

---

## 5. Core flow: Verify a credential — Mermaid sequence

```mermaid
sequenceDiagram
  autonumber
  actor V as Verifier
  participant SPA as React SPA
  participant API as VerifierController
  participant VS as VerificationService
  participant IPFS as IpfsService / Kubo
  participant CRY as Canonicalization + Crypto
  participant BCA as BlockchainAnchorService
  participant DB as PostgreSQL

  V->>SPA: upload signed envelope
  SPA->>API: POST /api/verifier/verify (multipart)
  API->>VS: verify(envelope)
  VS->>IPFS: fetch document by CID
  IPFS-->>VS: canonical document bytes
  VS->>CRY: recompute SHA-256 + verify Ed25519 signature
  CRY-->>VS: hash + signature check
  VS->>DB: load credential status (revoked?) + issuer key
  DB-->>VS: status, public key
  VS->>BCA: read anchor by tx hash (JSON-RPC)
  BCA-->>VS: anchored on-chain?
  VS->>DB: persist verification record
  VS-->>API: VerificationResult (checks)
  API-->>SPA: 200 JSON
  SPA-->>V: VALID / TAMPERED / REVOKED
```

## 6. Core flow: Verify a credential — PlantUML sequence

```plantuml
@startuml SSDCVE-Verify-Sequence
!theme plain
autonumber
title SSDCVE — Credential verification flow

actor Verifier as V
participant "React SPA" as SPA
participant "VerifierController" as API
participant "VerificationService" as VS
participant "IpfsService / Kubo" as IPFS
participant "Canonicalization + Crypto" as CRY
participant "BlockchainAnchorService" as BCA
database "PostgreSQL" as DB

V -> SPA : upload signed envelope
SPA -> API : POST /api/verifier/verify (multipart)
API -> VS : verify(envelope)
VS -> IPFS : fetch document by CID
IPFS --> VS : canonical document bytes
VS -> CRY : recompute SHA-256 + verify Ed25519
CRY --> VS : hash + signature check
VS -> DB : load credential status + issuer public key
DB --> VS : status, public key
VS -> BCA : read anchor by tx hash (JSON-RPC)
BCA --> VS : anchored?
VS -> DB : persist verification record
VS --> API : VerificationResult (checks)
API --> SPA : 200 JSON
SPA --> V : VALID / TAMPERED / REVOKED
@enduml
```

---

## Notes

- **Ports/config** (`backend/src/main/resources/application.yaml`): API `:6969`, Postgres `:5432`,
  IPFS API `:5001`, Anvil `:8545`; all overridable via `SSDCVE_*` env vars. Frontend API base via
  `VITE_API_BASE_URL` or the Vite `/api → :6969` proxy.
- **RBAC** (`SecurityConfig`): public → `/api/auth/**` + verifier verify/read endpoints;
  `/api/issuer/**` = ISSUER|ADMIN; `/api/holder/**` = HOLDER|ADMIN; `/api/admin/**` = ADMIN.
  Access token kept in memory (sessionStorage fallback only), refresh via secure cookie.
- **Stale docs:** `01-System-Overview.md` says "no blockchain in MVP", but the code now anchors
  hashes on a local **Anvil** chain (`BlockchainAnchorService`, `credential_anchors` table,
  `GET /api/verifier/chain/status`, `GET /api/verifier/anchor/{credentialNumber}`). The diagrams
  above reflect the code.
