# System architecture

Sources: [ARCH]; [ADR]; [MS]; [IFC]; [GOV]; [H]; [I]; [S10]; [P] §10; [DL] D-012, D-014, D-033, D-041, D-046, D-062, D-073, D-075, D-076, D-100, D-102, D-121, D-132, D-164, D-181, D-185 – D-187, D-186, D-194, OD-P5; [RM]; [FA]. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md). This document describes the system at the level of context, environments, deployment, trust boundaries and evidence protection. Component-level structure is described in `SOFTWARE_ARCHITECTURE.md`. No proprietary implementation detail, host detail or credential is reproduced.

## 1. Architectural drivers

| Driver | Consequence for the architecture | Source |
|---|---|---|
| Two research dimensions that must stay apart: classification accuracy (RQ1) and observational market association (RQ2–RQ4) | Separate experimental stages and separate views; constructs never derived from one another | [P] §1–§2; [ARCH] research requirements traceability |
| Scientific experimentation separated from agent-based financial intelligence | No call path between the agents and the experimental workflow in either direction; experiments use no agents and no LLM | [ARCH]; D-090, D-091 |
| Reproducibility and exact independent recomputation | Frozen datasets, pinned models, immutable runs, manifests with hashes, run pins | [P] §10–§11 |
| Rights and licence compliance | Provider rights gate, minimal content storage, no redistribution of texts or weights, default-deny external LLM transmission | D-026; D-076; [GOV] |
| Security and role separation | Mandatory authentication with two-factor authentication, backend-enforced RBAC, isolated environments | D-015; D-033 |
| No trading authority | No order execution, credentials for exchanges or portfolio functions in any FAIRLab environment | D-041 |
| Reuse of the author's prior work (prior work) | Reuse of existing mechanisms with minimal adapters; reused components identified as prior work | D-039, D-040, D-052 |

## 2. System context

```mermaid
flowchart LR
  OWN["Owner / researcher (DEV private; Academic PROD through the portal)"]
  EVA["Academic Evaluator (Academic PROD, through the FAIRLab Research Portal)"]
  subgraph FL["FAIRLab"]
    APP["Core application: web UI, API, policies, background loops, stores"]
    MLS["ML service: Methods A/B/C, benchmark, experiment workflow (isolated network)"]
    WRK["Owner AI Worker (Academic PROD only; isolated container)"]
  end
  NEWS["News and calendar providers (official press feeds, GDELT metadata, release schedules)"]
  MKT["Public market data (Binance spot candles)"]
  FG["Crypto Fear & Greed Index (alternative.me)"]
  HUB["Pinned artefact hosts (datasets and model at fixed revisions)"]
  LLM["External LLM provider: the Owner's private AI resources (optional; Owner only; manual runs)"]
  OWN -->|"authenticated session, 2FA"| APP
  EVA -->|"authenticated session; own deterministic runs, published results"| APP
  APP -->|"internal, token-protected"| MLS
  MLS -->|"audited egress gate, pinned acquisitions only"| HUB
  APP --> NEWS
  APP --> MKT
  APP --> FG
  APP -.->|"DEV: scoped, default-deny, manual only"| LLM
  APP -.->|"Academic PROD: signed, manual Owner runs only"| WRK
  WRK -.->|"scoped, default-deny, budgeted"| LLM
```

The context reflects the architecture documents [ARCH], the release state verified in [H] and [I], and Release 1.0 ([RM], [FA]). The external LLM provider is optional and is used only for manual runs started by the Owner, and only with data classes that have been explicitly decided (§6). In DEV the application calls it directly; on Academic PROD it is reached only through the isolated Owner AI Worker (§3.3). The Academic Evaluator never uses it, and scheduled and event-driven runs never call a model.

Related large diagrams: [system context (SVG)](diagrams/system_context.svg), [deployment (SVG)](diagrams/uml_deployment.svg).

## 3. Environments and deployment

### 3.1 Environment model

FAIRLab follows a software product-line approach (D-014): one private source repository, from which separately deployed instances are configured. Differences between instances are realised through configuration, feature flags, role policies and permissions; feature flags are not an intellectual-property boundary (D-014). The academic documentation (this repository) is held in a separate repository and never shares history with the platform repository (D-076).

| Environment | Purpose | Status | Access | Key properties |
|---|---|---|---|---|
| **FAIRLab DEV** (private) | Development, experimentation, validation; producer of the official experiment | **Implemented** and in use; runs Release 1.0 (`2abed49`), technically qualified; the earlier release `f473a49` passed the functional test ([H] §1); see [status](../14_governance/RELEASE_AND_STATUS.md) | Owner only, through an encrypted tunnel; temporary validation and role-test accounts only with owner approval (D-073) | Normal Mode and Academic Presentation Mode; full administration; optional LLM-based execution (owner-only, manual); technical confirmation (OD-X6) on; all scientific evidence of R1 produced and frozen here |
| **Academic R1 PROD** | Academic release for the Task 2 evaluation | **Operational**: Release 1.0 (`2abed49`) deployed on 2026-12-09 from a recorded image with its source commit; technically qualified; the formal R1.0 freeze needs separate Owner approval ([RM]) | Through the FAIRLab Research Portal https://fairlab.georgottowagner.com only, over HTTPS with authenticated access; the Owner account and an individual Academic Evaluator account (D-185 to D-187; D-132 foresaw read-only Evaluator accounts only) | Same source and role model as DEV; own databases, accounts, credentials, stored analyses, provider configuration and runtime settings (technical confirmation OD-X6 off); Academic Evaluator: interactive, own deterministic runs, published EXP-01 and EXP-02 (D-186), no administration and no LLM-based analysis; Owner LLM assessments only through the isolated Owner AI Worker; academic activity record; EXT-01 and EXT-02 not published in the application (OD-P5); Bring Your Own AI switched off (§3.3) |
| Academic R2 PROD | Future frozen release for the Master's thesis | Future (R2) | Evaluator | Derived from the exact accepted R1 baseline plus distinguishable thesis contributions (D-132) |

*Note: the access conditions originally set by D-132 (permanent read-only presentation, Evaluator-only access, no live LLM execution) are superseded by D-185 to D-187 and the later Owner decisions listed in [requirements §3.10](../02_requirements/REQUIREMENTS_ENGINEERING.md#310-requirements-from-r1-governance-decisions). The `ACADEMIC_USER` role is defined in the common role model but not used in the evaluation instance; own-key AI (Bring Your Own AI) is implemented but switched off, not authorised for R1.0 and not tested in the independent acceptance. DEV and Academic PROD are never synchronised: databases, accounts, credentials, stored analyses, provider configuration and runtime settings stay isolated.*

### 3.2 DEV deployment (as implemented)

The DEV deployment runs on a private cloud server (cloud-first execution, D-046; the owner's workstation is not a runtime dependency) and consists of two services [ARCH]:

| Service | Responsibility | Isolation |
|---|---|---|
| Core application | API, plain-JavaScript web interface, role policies, background loops (news acquisition, calendar, orchestration, live classification), SQLite stores, maintenance command-line tools | Non-root container user, read-only root file system; one access policy per route, checked at start-up (fail-closed) [ARCH] |
| ML service | Methods A/B/C, the SEntFiN benchmark and the eleven-stage experiment workflow | Internal network only, token-protected; read-only mount of the frozen research datasets; network egress only through an audited gate armed per job for pinned acquisitions [ARCH] |

Stage 10 of the experiment workflow (the market-reaction comparison) is computed in the core application from the pinned scientific market-reaction run [ARCH; S10]. The deployed image of release `f473a49` was shown to be byte-identical to the tagged source commit (333 of 333 shipped files equal; [I] check 1.3).

### 3.3 Academic PROD deployment (R1.0)

Academic PROD is a separate instance of the same application source and role model, described here at component level; host, network and account details are not reproduced. Release 1.0 (commit `2abed49`) was deployed on 2026-12-09 from a recorded image with its source commit; only the application container was recreated, while the ML service, the Owner AI Worker, the reverse proxy and the tunnel stayed unchanged ([RM]; [V&V §8.1](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance)).

| Element | Responsibility | Isolation and controls |
|---|---|---|
| Application container | API, web interface with the shared Overview, Central AI Orchestrator and agent pages for the Owner and the Academic Evaluator, role policies, background loops, stores | Same controls as in DEV (§3.2): one access policy per route, server-side role checks; the Academic Evaluator's runs are deterministic and stored as its own PERSONAL runs |
| ML service container | Live classification (Methods B and C) and inference on the Evaluator's own texts | Internal network only, token-protected. The official Method B artefact and its cross-validation report are absent from the Academic PROD ML store, so the Benchmark shows "not available in this environment"; live classification uses the operational artefact with bit-identical learned parameters (FA-D1) |
| Owner AI Worker container | Executes the Owner's manual LLM assessments with the Owner's private AI resources | Separate container with its own credential store, signed and non-replayable requests, budgets and its own log; accepts only manual runs started by the Owner; never used by scheduled or event-driven runs or by the Academic Evaluator |
| HTTPS reverse proxy | Terminates HTTPS and forwards requests to the application | Single entry point of the application |
| Cloudflare tunnel | Connects the reverse proxy to the public FAIRLab Research Portal https://fairlab.georgottowagner.com | The application is reached through the portal with authenticated access only |
| Data volumes | Databases, stored analyses, research records, academic activity record | Isolated from DEV and never synchronised; official records cannot be changed (§7) |

**Academic activity record.** An append-only record of the Academic Evaluator's activity, kept separate from the security audit log. It holds no secrets, no entered texts and no IP addresses; only the Owner can view it. It is deleted manually, at the latest 12 months after the evaluation. Automatic page-refresh entries are recorded and are not manual Evaluator actions.

**Publication controls.** EXP-01 and EXP-02 are published interactively to the Academic Evaluator through publication approvals on the official experiment pins (D-186); approval to publish stays separate from the selection of an input run (ADR-04). EXT-01 and EXT-02 were executed and independently verified; they are supplementary research documented in this repository, and their detailed results are not published in the Evaluator application (OD-P5). The Owner retains authorised access. The Evaluator's own runs never enter the published scientific results.

**Environment-specific runtime settings.** Technical confirmation (OD-X6) is switched off on Academic PROD and on in DEV; Bring Your Own AI is switched off. These are runtime settings of one common implementation, not divergent code or role definitions.

### 3.4 Releases and their state (2026-12-09)

| Release | State | Evidence |
|---|---|---|
| R1.0 scientific baseline (commit `666e51b`) | Accepted as the scientific baseline for the official experiment (D-111); producer of the official experiment and of its SCIENTIFIC market-reaction input run | [S10] |
| Pinned extension image (commit `b5c7928`) | Used for the one-off execution of EXT-01 and EXT-02 (D-129); retained for exact reproduction of the extension records | [X-L] observation L2-1; [I] check 7.1 |
| DEV release `f473a49` | Final functional acceptance test: READY FOR OWNER ACCEPTANCE; no S1 or S2 defects; ten minor findings FR-01 … FR-10 | [H] |
| Release candidate `3d054ee` | Corrections of FR-01 … FR-10; replaced by later candidates | — |
| Release candidate `a6d4b62` | Re-checked on 2026-12-02: **NOT READY**, because of FR-06 only (a label in the timeline) | Re-check report |
| Release candidate `a9b88f0` | Corrects FR-06 and the data-class reference (DC-REF); final check closed on 2026-12-09 (R1-A20): FR-06 verified by its regression test and by a live Academic PROD run of Release 1.0 with a real Orchestrator LLM interpretation, labelled "LLM-assisted interpretation"; DC-REF accepted on its passed regression test, **not exercised live** through the data-classes card | [Status](../14_governance/RELEASE_AND_STATUS.md) |
| First Academic PROD deployment line (M1, 2026-12-08) and `0264b64`, `62f6921` | Academic access, Owner AI Worker, D-194 policy and the unified agent pages; UAT corrections and the Macro and Market Analyst pages (M2) | [Status](../14_governance/RELEASE_AND_STATUS.md) |
| **Release 1.0 (`2abed49`)** | Deployed to Academic PROD on 2026-12-09 from a recorded image with its source commit; DEV runs the same commit; both technically qualified; R1.0 software phase closed by the Owner on 2026-12-09. The formal R1.0 freeze and the publication of this repository need separate Owner approval | [RM]; [FA]; [V&V §8](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance) |
| Academic R1 PROD | Operational; runs Release 1.0 since 2026-12-09 | [RM] |

## 4. Trust boundaries

| Boundary | Content | Controls (as documented) |
|---|---|---|
| TB-1 Users | Owner/researcher browser; Academic Evaluator browser (Academic PROD only, through the FAIRLab Research Portal, tunnel and HTTPS reverse proxy) | Authentication with Argon2id password hashing, TOTP two-factor authentication, server-side sessions with idle and absolute expiry, CSRF and origin checks (D-033; [ARCH]) |
| TB-2 Core application | API, user interface, background loops | One access policy per route; role- and owner-based authorisation enforced server-side; Academic Presentation Mode is a presentation feature, not an access control (D-075; [H] §3.10) |
| TB-3 ML service | Scientific computation | Internal network, token-only access; audited egress for pinned acquisitions [ARCH] |
| TB-4 Persistent data | Stores, frozen research package, experiment records, evidence seal | Frozen experiment directories, write-once authorisation record, sealed evidence list (§7) |
| TB-5 External services | Data providers, artefact hosts, optional LLM provider | Provider rights gate; pinned revisions with hash checks; default-deny data-class policy for LLM transmission (§6); on Academic PROD the LLM provider is reached only through TB-7 |
| TB-6 Academic publication | This documentation repository | Selective, approved, non-proprietary content only (D-076) |
| TB-7 Owner AI Worker (Academic PROD) | The Owner's private AI resources and their credentials | Separate container with its own credential store; the application can only send signed, non-replayable requests within budgets; manual Owner runs only; own log; unreachable for the Academic Evaluator and for scheduled or event-driven runs (D-164) |
| TB-8 Academic activity record (Academic PROD) | Record of the Academic Evaluator's activity | Append-only, separate from the security audit log; no secrets, entered texts or IP addresses; Owner-only view; manual deletion at the latest 12 months after the evaluation; excluded from this repository |

## 5. Separation of research data and operational data

The frozen research dataset (274 Bitcoin news events) and the scientific records are kept apart from the operational news flow. The as-is audit of 2026-11-29 identified boundary weaknesses (for example, the frozen dataset was visible to operational consumers) [ARCH]. The target architecture defined one logical separation across all consumers (ADR-01) and the corresponding safeguards were approved for R1 (D-102). The final acceptance test verified that the official, scientific, extension and governance evidence was unaffected by operational and LLM-based runs ([I] post-test re-check EX-4).

## 6. Data governance for external LLM processing

Technical filtering and permission to transmit are treated as separate questions [GOV §1]:

| Element | Rule | Source |
|---|---|---|
| Default | Every data class is denied unless an owner decision is recorded | [GOV]; [I] check 3.2 |
| Decided classes (state at the acceptance test) | Official FOMC text, official US press material and release schedules, and neutral FAIRLab instructions (by recorded decision); FAIRLab-computed market values without raw candles and the structured orchestrator codes (by policy) | D-138, D-141, D-146 – D-149, D-180; [H] entry condition EN-9 |
| Hard-denied classes (never sent, cannot be recorded) | Publisher content (headlines, summaries, URLs, per-item publisher identities), research datasets and official experiment items, market data of other venues, raw market data, prior-work code and configuration | D-144, D-145; [I] check 3.3 |
| Inheritance | Derived segments inherit the restrictions of their source classes | [I] check 3.1 |
| Trigger classes | Scheduled and event-driven runs never call a model; only manual runs by the configured owner account can | D-164, D-167; [I] check 3.4; [H] §3.11 |
| Environments | DEV: Owner-only manual execution. Academic PROD: Owner-only manual execution only through the isolated Owner AI Worker; never for the Academic Evaluator; Bring Your Own AI switched off | D-165; D-132 (superseded); D-185; §3.3 |
| Decision authority | LLM assessments explain only and never change a deterministic output; the integrated assessment is decided by fixed, versioned rules | D-194; D-156 |
| Scientific evidence | LLM output never enters, alters or interprets official or supplementary scientific evidence; no reported result used a language model | [GOV] §4; D-156 |

During the acceptance test, the provenance of every real execution listed only decided classes as sent; undecided classes were withheld, and hard-denied content was never sent ([H] §3.12).

## 7. Persistence and evidence protection

| Mechanism | Purpose | Evidence |
|---|---|---|
| Frozen research dataset with fingerprint | The 274-event Bitcoin dataset is frozen with an archive hash and a content fingerprint, verified before use | D-061; [P] §4 |
| Pinned datasets and model | FPB, SEntFiN and FinBERT fixed by source commit or revision and file hashes | [P] §4 |
| Write-once official authorisation record | Binds the protocol sha256 and the decision references to the official experiment | [S10]; [I] check 6.2 |
| Locked official configuration | The official configuration hash (`config_sha256`) equals the locked preset | [S10] |
| Run pins separate from publication approval | The official experiment reads its input market-reaction run only through an explicit, audited pin; selection of an input is separate from approval to publish (ADR-04) | [ADR] ADR-04; [I] check 6.8 |
| Publication approvals | EXP-01 and EXP-02 are visible to the Academic Evaluator only under recorded publication approvals on the official experiment pins; unchanged by the Release 1.0 deployment | D-121; D-186; [RM] |
| Frozen experiment records | The 17 files of the official experiment are frozen; their hashes are re-checked | [I] check 6.1 |
| Evidence seal | A SHA-256 list of 1,106 evidence files with no writable file or directory | [I] check 6.5 |
| Extension records with digests | EXT-01 and EXT-02 records carry canonical digests that recompute | [I] check 6.6 |
| Protected code paths | Scientific code, the protocol bytes and the reused prior-work copies unchanged across releases | [I] check 2.3 |
| Immutable analysis results | Completed agent assessments are never relabelled; no retrospective backfill | D-158, D-174, D-181 |

## 8. Diagrams

All diagrams are on the page [Architecture diagrams](DIAGRAMS.md).
