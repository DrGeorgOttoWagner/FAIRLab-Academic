# Requirements engineering

Sources: [RS] (requirements specification v0.2 with change sets CS-02 to CS-04); [DL] decisions D-011 … D-194 and the final-acceptance decisions FA-D1, FA-D2; [RM]; [FA]; [P]; [ADR]; [MS]; [GOV]; [H]; [I]; [S10]; [ARCH]. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md).

## 0. Basis and conventions

- **Documented requirements only.** Every requirement below is taken from the requirements specification [RS] or from a recorded decision [DL]. No requirement is inferred retrospectively from the implementation.
- **Precedence.** The requirements specification is a draft baseline written on 2026-11-28, before the scope changes of D-048, D-060/D-062 and D-100. Where it conflicts with a later decision, the later decision prevails, and the superseded requirement is marked as such. Early documents use the former working name "Astra" or "ASTRA" for the agent system; the platform name is FAIRLab (D-011), and "AI Orchestration" replaces the internal name in the user interface (D-036).
- **Identifiers.** Requirement identifiers (for example `DATA-003`, `SEC-012`) are those of [RS]; decision identifiers (D-nnn) are those of the decision log. Verification methods follow [RS]: I = inspection, A = analysis, T = test, D = demonstration.
- **Release scope.** "R1" denotes FAIRLab Release 1 (Task 2). Items marked **R2 (future)** are documented as deferred to Release 2 (Master's thesis) and are not part of R1.

## 1. Stakeholders and roles

### 1.1 Stakeholders

| Stakeholder | Interest | Source |
|---|---|---|
| Project owner (student, developer, author; owner of the prior work) | Research, product direction, all approvals; FAIRLab research concept, objectives, requirements, architectural decisions and scientific direction originate from the owner | [RS] §2; D-183 |
| IU examiner / academic evaluator | Traceable, verifiable evidence; individual, authenticated, interactive access to the operational Academic PROD instance through the FAIRLab Research Portal (Academic Evaluator role, §1.2; D-073 originally foresaw read-only access) | [RS] STK-003; D-073; D-185 – D-187 |
| Target user: cryptocurrency and financial research analyst | Consolidated news, explained sentiment, market context, no trading instructions | [RS] STK-001, STK-002 |
| Start-up peers (task scenario) | Business case | [RS] STK-005 |
| News-source, market-data and dataset providers (licensors) | Licence and rights compliance, attribution | [RS] §2, IP-003; D-026 |

### 1.2 Application roles

| Role | Access in R1 | Source |
|---|---|---|
| Administrator (owner account) | Full access, including governance mutations (LLM activation, data-class decisions, runtime switch), which are restricted to the configured owner account | D-015; [I] check 3.6; [H] §3.10 |
| Administrator (non-owner) | Administration available; owner-only controls disabled and refused server-side | [H] §3.10 |
| Researcher | Research and analysis functions; no administration, no presentation settings, no mode, model or authorisation control | PLT-003; [H] §3.10 |
| Academic Evaluator (`ACADEMIC_EVALUATOR`) | Interactive access to the operational application on Academic PROD: own deterministic agent and team analyses, stored as the Evaluator's own PERSONAL runs and isolated from other users and from the published scientific results; NLP/ML/DL inference on own texts; the published research results (EXP-01 and EXP-02 under publication approval, §3.9). No administration or governance access and no LLM-based analysis (the Owner's AI resources are excluded; Bring Your Own AI is switched off). A welcome and onboarding dialog explains the scope. The Owner may access the Evaluator's analyses for authorised academic governance and evaluation documentation (§3.10) | PLT-005; D-073 (read-only, superseded); D-121; D-185 – D-187; D-186; [H] §3.9–§3.10; [FA] |
| Academic User (`ACADEMIC_USER`) | Defined in the common role model (D-185 – D-187); not used in the Academic PROD evaluation instance of R1.0 | D-185 – D-187 |

## 2. User needs

| Need | Stakeholder requirement |
|---|---|
| Review recent BTC-relevant news from several sources in one place, with links to the original source | STK-001 |
| See textual sentiment with model provenance and an explanation, without receiving trading instructions | STK-002 |
| Trace every reported metric to a stored experiment run and dataset version | STK-003 |
| Demonstrate that no proprietary prior-work asset is included without approval | STK-004 |
| Receive a business case (customers, market, competitors, scaling) | STK-005 (report content) |

## 3. Functional requirements

### 3.1 Data acquisition

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| SYS-001 | Acquire news for configurable research targets from at least two licence-checked sources; BTC is the first configured target | [RS] CS-02; D-049 (BTC/USDT is the only active target in R1) | Implemented |
| SYS-002 | Access market data through a generic provider interface; BTC/USDT spot from a public, unauthenticated endpoint is the first implementation | [RS] CS-02; D-036 | Implemented |
| SYS-003, FG-1 | Acquire, persist and display the Crypto Fear & Greed Index with mandatory attribution | [RS]; D-159 | Implemented |
| DATA-001, DATA-002 | Keep publication, first-seen, ingestion, analysis and availability timestamps distinct; a missing publication time stays null and is never replaced | [RS] §5 | Implemented ([ARCH] temporal semantics: a missing publication time is stored as null) |
| DATA-004 | Detect exact and near-duplicate news and link them to one story | [RS] §5 | Implemented (story clusters; [H] §3.2) |
| DATA-005, DATA-006 | Retain source attribution; store only titles, provider summaries and metadata, not full article bodies, unless the licence permits | [RS] §5 | Implemented ([ARCH] data flow and provenance; [H] §3.8: publisher feeds metadata only) |
| DATA-010 | Present only genuine items acquired from external providers; no synthetic or generated news | [RS] CS-03 | Specified |
| DATA-011 | Each provider carries a rights status; restricted providers are not enabled without a recorded rights basis | [RS] CS-03; D-026 | Implemented ([H] §3.8) |
| DATA-013 | Expose per-provider status, last success, errors, statistics and freshness, with retry and back-off | [RS] CS-03 | Implemented; display defect FR-03 (S4) ([H] §5) corrected in a later release candidate (`3d054ee`) |
| — | Frozen research dataset for the market-reaction study, separated from operational consumers | D-061; D-092; ADR-01; D-102 | Specified (ADR-01; safeguards approved in D-102); final verification evidence not in the sources reviewed |

### 3.2 NLP, ML and DL classification

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| SYS-004 | Classify the sentiment of relevant news with at least two model families | [RS] §3 | Implemented with three methods (D-062) |
| NLP-009 | Evaluate the existing rule-based classifier (Method A) unmodified | [RS] CS-03; [P] §3 | Implemented |
| NLP-003 | Train a TF-IDF + logistic regression classifier (Method B) on a licence-checked public labelled dataset with fixed seed and documented preprocessing | [RS] §6; [P] §6 | Implemented (trained on FPB) |
| NLP-004 | Apply a pretrained FinBERT model (Method C) without fine-tuning, recording its revision | [RS] §6; [P] §3 | Implemented |
| NLP-008 | Map all label sets to {negative, neutral, positive} | [RS] §6; [P] §5.1 | Implemented |
| NLP-010, NLP-011 | Correct macro-F1 aggregation (F1 = 0 for classes with support and no predictions); paired comparisons with McNemar's test and Holm correction plus paired bootstrap CIs | [RS] CS-03; [P] §7 | Implemented |
| SW-004 | Every prediction records model name, revision or hash and preprocessing version | [RS] §4 | Implemented (predictions carry method identity and input text hash; [P] §3) |
| — | Live classification of new items by Methods B and C ("Sentiment Intelligence" module), never treated as official evidence | D-062; [ARCH] | Implemented |
| SCI-001 … SCI-003 | Independently annotated BTC headline test set with re-annotation and κ | [RS] §10 | **Superseded** by D-048 / D-060 / D-062 and the protocol: accuracy is measured on the human-labelled SEntFiN benchmark; a human-labelled BTC benchmark is **R2 (future)** ([R] §10) |

### 3.3 Specialist agents

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| AGT-018 | Agents are registered, configured, activated and permission-controlled through an agent registry; ML models are tools, not agents | [RS] CS-04 | Implemented ([H] §3.4: unified component configuration) |
| D-100 | R1 keeps the Central AI Orchestrator and four specialist agents (News, Market Sentiment, Macro, Market Validation, the latter later presented as the Market Analyst); the Market Sentiment Agent is extended with a deterministic computational-sentiment section built from the Method A/B/C classifications ("Extend, Not Replace") | D-100, D-102; [MS] | Implemented ([H] §3.2) |
| AGT-013 | Deterministic NLP services are invoked as tools with typed inputs and outputs and are not presented as autonomous agents | [RS] CS-02 | Specified |
| D-156 | All five components keep a deterministic baseline and may produce a separate LLM-assisted verdict; LLM findings never overwrite the deterministic result | D-156 | Implemented ([H] §3.2, §4) |
| D-131 | Technical confirmation (OD-X6) in the market agent as a functional heuristic only, with no claim of predictive value | D-131, D-163 | Implemented; environment-specific runtime setting: enabled in DEV ([H] entry condition EN-9), switched off in Academic PROD (§3.10) |
| D-155 | Macroeconomic context is non-directional; hawkish or dovish tone is never converted into a buy or sell direction | D-155 | Implemented ([H] §3.2: macro and Fear & Greed shown as context only) |
| AGT-016, AGT-017, D-041 | No trading, order-execution, portfolio or risk-decision capability in any FAIRLab edition; trading authority NONE | [RS] CS-02/CS-03; D-041 | Implemented ([H] §3.11: trading authority NONE) |
| AGT-014, AGT-019 | Persist an observable execution trace; visualise only stored, real execution events | [RS] CS-02/CS-04 | Implemented; timeline labelling defect FR-06 (S3) ([H] §5) corrected in `a9b88f0`; final check of FR-06 and DC-REF closed on 2026-12-09 (R1-A20): FR-06 verified by its regression test and by a live Academic PROD run of Release 1.0 with a real Orchestrator LLM interpretation, labelled "LLM-assisted interpretation"; DC-REF accepted on its passed regression test, **not exercised live** through the data-classes card ([status](../14_governance/RELEASE_AND_STATUS.md)) |
| D-099 (five-analyst team) | Five-analyst team with a Computational Intelligence Analyst | D-099; [5A] | **Deferred, R2 (future)** (D-100) |

### 3.4 Orchestration

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| AGT-010, AGT-020 | One coordinator for manual, scheduled and event-driven execution with de-duplication, concurrency limits, bounded retries, budgets and persistent state | [RS] CS-02/CS-04 | Implemented ([H] §3.11) |
| D-174 | Deterministic integrated directional decision table D1–D6 (`fairlab-orch-direction/2`): independent technical direction, agreement or contradiction with news-derived sentiment, explicit abstention, Fear & Greed and macro as context only, distinction between "corroborated by news sentiment" and "technical only", no backfill; an operational research heuristic, not a validated prediction or trading strategy | D-152, D-153, D-173, D-174 | Implemented ([H] §3.1, §3.2) |
| D-157, D-158 | Seven analytical timeframes (1m, 5m, 15m, 1h, 4h, 1d, 1wk); a timeframe change never relabels a completed result | D-157, D-158 | Implemented ([H] §3.5) |
| D-181 | Timeframe-triggered analysis: changing the timeframe starts a new analysis only if a candle of that timeframe has closed since the last analysis on it; otherwise the stored current result is used; completed assessments stay immutable | D-181 | Implemented ([H] §3.5) |
| D-164 | Scheduled and event-driven executions never use external models, regardless of account or settings | D-164 | Implemented ([H] §3.11; [I] check 3.4) |

### 3.5 LLM governance

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| SW-003 | LLM access through a provider interface, so that the provider or model can be changed by configuration | [RS] §4; ADR-16 | Implemented (provider-neutral reasoner interface, [ADR] ADR-16) |
| D-102 | Deterministic execution is the default; data-governance approval and the scoped data filter are mandatory before any external LLM activation | D-102, D-126 | Implemented |
| D-138 … D-150, D-175, D-180 | Data classes for external transmission: default deny; decided classes by record or policy; hard-denied classes (publisher content, research data, other-venue market data, raw market data, prior-work code and configuration) can never be sent | D-138 – D-150, D-175, D-180; [GOV] | Implemented ([H] §3.12; [I] checks 3.1–3.3) |
| D-165 … D-169 | Activation conditions: originally private DEV only; manual execution by the owner account only; per-component authorisation; model selection only among discovered models; staged activation of the five components | D-165 – D-169 | Implemented ([H] §3.3, §3.4). The environment condition is extended for R1.0: on Academic PROD the Owner's private AI resources are used only through the isolated Owner AI Worker (§3.10, R-GOV-3); the Academic Evaluator never uses them |
| D-177 | After initial authorisation, the owner can switch components between deterministic and LLM-based modes and select models through the user interface without renewed approval | D-177 | Implemented ([H] §3.3) |
| AGT-006, AGT-007 | No buy/sell/hold recommendations or price targets from the LLM-based analysis; no causal claims from temporal co-occurrence | [RS] §7 | Specified; LLM outputs are findings without decision authority ([H] §3.2) |
| D-132 | Academic PROD has no live LLM execution | D-132 | **Superseded** by D-185 and the Owner AI Worker design (§3.10): Owner-only, manual LLM assessments through the isolated worker. Bring Your Own AI (own-key AI, D-185) is implemented but switched off: not authorised for R1.0 and not tested in the independent acceptance |
| AGT-021 (original wording) | Earlier provider policy | [RS] CS-04 | Superseded by D-034, D-137, D-179 (owner-only, manual use; originally private DEV only, on Academic PROD through the Owner AI Worker, §3.10) |

### 3.6 Research lab (AI Research Lab, Sentiment Intelligence)

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| SYS-006, UI-005 | Present only measured results loaded from stored experiment records, with the run identifier; no hard-coded metrics | [RS] §3, §8 | Implemented ([S10] F.4; [H] §3.6) |
| D-062 | Integrated module with live classification, datasets, models and training, benchmark and experiments; official results produced by the FAIRLab platform | D-062, D-064 | Implemented |
| SCI-004, SCI-005 | Record library versions, model revisions, dataset hashes and seeds per run; freeze the protocol before the final runs and log later changes as deviations | [RS] §10 | Implemented ([P] §10; [S10]) |
| SCI-008 … SCI-010 | Report all results, including contradicting ones; no forecasting claims from classification results; evaluate dimensions separately | [RS] §10 | Applied in the reporting ([R] §11) |
| [P] §13 | Development and exploratory runs are never reported as results; official vs supplementary research is distinguished | [P] §13 | Implemented (badges and labels; [H] §3.6) |

### 3.7 Market reaction

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| [P] §8 | Event-window measures for five windows, coverage-aware pseudo-event baseline, base rates, flags, `PRICE_REPORT` indicator, sensitivity views, dependence disclosure | [P] §8; D-058 | Implemented; the combined sensitivity view of §8.6 was **not** implemented (protocol deviation, see `../07_limitations/`) |
| ADR-04 | Explicit, persistent run pins for the input of official experiments, separate from publication approval; no substitution by the latest run | ADR-04; D-109, D-115 | Implemented ([S10]; [I] check 6.8) |
| D-050 | Visualisation independent of analysis: reactions always from one-minute bars with fixed windows | D-050 | Implemented ([ARCH] temporal semantics) |
| — | Wording: association, not causation; event time is the first GDELT observation, not publication | [P] §8, §9 | Implemented; status-badge wording defect FR-04 (S3) ([H] §3.7, §5) corrected in a later release candidate (`3d054ee`) |

### 3.8 Administration

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| PLT-006 | Administrators enable or disable installed features at runtime, with an audit entry per change | [RS] CS-02 | Specified |
| PLT-012 | Administrator-only data source manager: provider configuration, enable/disable, status, statistics, errors, usage | [RS] CS-03 | Implemented ([H] §3.8: ten administration tabs, 23 news, calendar and sentiment sources) |
| SEC-015 | Security audit without secrets | [RS] CS-04 | Implemented; audit-detail rendering defect FR-01 (S3) ([H] §5) corrected in a later release candidate (`3d054ee`) |
| D-176 | External provider account authentication addressable from the administration interface; authentication separate from execution authorisation | D-176 | Implemented (status and sign-out routes only; no code-relay sign-in route, [I] check 3.5) |

### 3.9 Academic presentation

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| D-073, PLT-005 | Evaluators receive individual accounts on the separate Academic PROD instance only; never access to DEV | D-073; [RS] CS-02 | Implemented: Academic PROD is operational behind the FAIRLab Research Portal with authenticated access only (Release 1.0); the role is defined and qualified in both environments with DEV test accounts. The original read-only scope is superseded by D-185 to D-187: the Academic Evaluator works interactively within the limits of §1.2 |
| D-075, ADR-05 | Server-side Evaluator scope: only explicitly authorised official evidence and sanitised academic information; Academic Presentation Mode is not an access control | D-075; ADR-05 | Implemented ([H] §3.9–§3.10) |
| D-121 | Official experiment results are visible to Evaluators only under a publication approval (G-7) | D-121, D-122 | Implemented; publication approvals recorded on the official experiment pins of EXP-01 and EXP-02 (D-186, 2026-12-06); EXT-01 and EXT-02 are not published in the Evaluator application (OD-P5) |
| D-132 | Academic PROD: permanent academic presentation, Evaluator-only access, no normal mode, no administration, no live LLM execution, no operational mutation controls; future portal https://fairlab.georgottowagner.com | D-132 | **Superseded in part by D-185 to D-187**: the portal https://fairlab.georgottowagner.com is operational (Release 1.0); the Academic Evaluator works interactively (§1.2); the Owner also uses Academic PROD, with Owner-only LLM assessments through the isolated Owner AI Worker; the `ACADEMIC_USER` role is defined but not used in the evaluation instance; Bring Your Own AI implemented but switched off |
| UI-006 | Persistent notice that the tool is a research prototype and not investment advice | [RS] §8 | Implemented ([H] §3.1, §3.9) |
| D-161 | Attributed contextual Fear & Greed display in Academic R1 PROD | D-161 | Implemented on Academic PROD (Release 1.0): attributed daily context in the shared agent pages, never a directional input |

### 3.10 Requirements from R1 governance decisions

These requirements were set by Owner decisions after the requirements specification and are implemented in Release 1.0 (commit `2abed49`). Their qualification is summarised in [V&V §8](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance).

| ID | Requirement (summary) | Source | R1 status (evidence) |
|---|---|---|---|
| R-GOV-1 | **Environment independence.** DEV and Academic PROD share one application source and one role and RBAC model; their databases, accounts, credentials, stored analyses, AI provider configuration and runtime settings are isolated and never synchronised. Runtime settings may differ by environment (for example technical confirmation OD-X6: on in DEV, off in Academic PROD) | D-014; D-185 – D-187; Owner configuration-management decision (2026-12-08) | Implemented; both environments run `2abed49` and were qualified independently; post-deployment checks confirmed accounts, settings and stored analyses unchanged ([RM]) |
| R-GOV-2 | **Deterministic decision authority (D-194).** The integrated assessment of the Central AI Orchestrator and its decision authority are deterministic: fixed, versioned rules (directional rules D1–D6, active on Academic PROD since 2026-12-08). Optional LLM assessments explain only and never change a deterministic output. Runs recorded before the policy keep their original state ("abstained, policy pending") | D-194; D-156; D-174 | Implemented; regression of the Orchestrator consistency passed in the Release 1.0 qualification |
| R-GOV-3 | **Isolated Owner AI Worker.** On Academic PROD the Owner's private AI resources are used only through an isolated Owner AI Worker: a separate container with its own credential store, signed and non-replayable requests, budgets and its own log. Only manual runs started by the Owner use it; scheduled and event-driven runs never do; the Academic Evaluator can never use it | D-164; D-167; Owner AI Worker design (2026-12) | Implemented; unchanged by the Release 1.0 deployment ([RM]) |
| R-GOV-4 | **Academic Evaluator scope.** Interactive access as in §1.2: own deterministic agent and team analyses as isolated PERSONAL runs; NLP/ML/DL inference on own texts; published research results; no administration, governance or LLM-based analysis; welcome and onboarding dialog. The Owner may access the Evaluator's analyses for authorised academic governance and evaluation documentation | D-185 – D-187; D-075; ADR-05 | Implemented; qualified for both roles; independent Evaluator acceptance GO within the tested scope ([FA]) |
| R-GOV-5 | **Academic activity record.** An append-only record of the Academic Evaluator's activity, separate from the security audit log, without secrets, entered texts or IP addresses; viewable by the Owner only; deleted manually, at the latest 12 months after the evaluation. Automatic page-refresh entries are recorded and are not manual Evaluator actions | D-185 – D-187; academic access decisions (2026-12) | Implemented; all activity records unchanged by the Release 1.0 deployment ([RM]) |
| R-GOV-6 | **Publication policy.** EXP-01 and EXP-02 are published interactively to the Academic Evaluator under publication approvals on the official experiment pins. EXT-01 and EXT-02 (executed and independently verified supplementary research) are documented in this repository; their detailed results are not published in the Evaluator application, and the Owner retains authorised access | D-121; D-186; OD-P5 | Implemented; the EXT access policy passed the Release 1.0 regression |
| R-GOV-7 | **Bring Your Own AI.** Own-key AI access for academic users is implemented but switched off | D-185 | Not authorised for R1.0 and not tested in the independent acceptance; no availability is claimed |

## 4. Non-functional requirements

| Category | Requirement (summary) | Source | Verification evidence / status |
|---|---|---|---|
| **Reproducibility** | Experiment results regenerable from a frozen snapshot and configuration (NFR-003); three levels of numerical agreement (same-platform reproduction, exact metric agreement, cross-platform equivalence) | [RS] NFR-003; [P] §10 | [S10] F.2, level (b), level (c); see `../08_reproducibility/` |
| **Provenance** | Frozen datasets with content hash (DATA-008); model identity per prediction (SW-004); contribution register prior work / third party / new (PROV-001); immutable prior-work baseline committed unchanged first (PROV-002, PROV-004); every reported metric traceable to a run (STK-003) | [RS] | [I] checks 1.3, 2.3, 6.1–6.9 |
| **Explainability** | Textual sentiment, potential market implication and observed movement stored separately and never derived from one another automatically (DATA-009); evidence references and separation of facts and interpretation in LLM-based output (AGT-003, AGT-004); recorded basis of each integrated direction (D-174) | [RS]; D-174 | [H] §3.1–§3.2 (legend and basis labels) |
| **Security: authentication** | No anonymous access (SEC-010); username and password with Argon2id, generic errors, rate limiting and lockout, no default credentials (SEC-011); RFC 6238 TOTP, mandatory for Administrator and Researcher, configurable for Evaluator (SEC-012); server-side sessions with secure cookies, idle and absolute expiry, CSRF protection (SEC-013) | [RS] CS-04; D-033 | [ARCH] (Argon2id, TOTP with replay guard, sessions); [I] check 5.1 (public routes limited to health, login and authentication endpoints) |
| **Security: authorisation (RBAC)** | Role-based access control enforced on the backend for API, events, agents, scheduler and administration; user-interface visibility is not relied upon (SEC-014, PLT-004) | [RS] | [H] §3.10 (server-side 403 refusals per role); [I] checks 3.6, 5.1 |
| **Security: environments** | DEV and release isolated; DEV reachable only through an encrypted tunnel; release only via HTTPS (SEC-015, INF-001, INF-003) | [RS] | DEV verified as private ([H]); Academic PROD deployed (Release 1.0), reached only through the FAIRLab Research Portal over HTTPS with authenticated access; data, accounts, credentials, provider configuration and runtime settings isolated from DEV (§3.10) |
| **Secrets** | Keys supplied outside the code and never written to documentation or logs (SEC-001, SW-005) | [RS] | [H] §3.12 (credentials never displayed) |
| **Data governance and rights** | Licence register for every dataset, model, source and library (IP-003); no redistribution of copyrighted material (IP-004); minimal content storage (DATA-006); rights gate per provider (DATA-011); default-deny external LLM transmission (D-138 – D-150) | [RS]; D-026; D-076 | [H] §3.8, §3.12 |
| **IP separation** | No prior-work code without owner approval, attribution and provenance (IP-001, IP-002, PLT-011); trading modules not imported | [RS] | [I] check 2.3 (protected paths unchanged) |
| **Performance** | API responses for stored data with p95 latency < 500 ms on the target machine (NFR-002, priority P1); at least 20 natural events as the minimum for an empirical p95 of live classification latency (OD-15) | [RS]; D-078 | No verification evidence for NFR-002 was found in the sources reviewed; the live-classification latency criterion was assessed as conditional in an earlier review ([ARCH]) |
| **Availability and degradation** | A failing data source does not stop the other sources or the user interface, and the failure is visible (NFR-004) | [RS] | [H] §3.8 (provider rate-limited with back-off while 22 sources remained ready) |
| **Backups** | Daily backup and one restore test before release (INF-004); backup handling made mandatory for R1 in ADR-09 | [RS]; ADR-09 | Verification evidence not in the sources reviewed |
| **Release immutability** | Each academic release deployed from a tagged, checksummed artefact after owner approval (INF-005) | [RS] | Partly met: Release 1.0 (commit `2abed49`) is deployed to Academic PROD from a recorded image with its source commit ([RM]); the formal R1.0 freeze tag needs separate Owner approval |

## 5. Traceability: research objective → requirement → component → verification evidence

| # | Research or project objective | Requirements | Component(s) | Verification evidence |
|---|---|---|---|---|
| 1 | RQ1: classification accuracy against independent human labels | [P] §3–§7; NLP-003, NLP-004, NLP-008 … NLP-011; SCI-004, SCI-005 | ML service: Methods A/B/C, benchmark construction (E1/E2), experiment workflow (stages 1–9), statistics | [S10] F.2 (determinism), level (b) recomputation PASS, level (c) PASS; Tables 1–6; [H] §3.6 (displayed values equal the verified reference) |
| 2 | RQ2: association of sentiment with subsequent BTC/USDT movement | [P] §8.1–§8.3; measurement conventions and baseline (D-058) | Market-reaction run (SCIENTIFIC run `c366c5de…`), stage-10 comparison | Independent recomputation of the market-reaction run (D-114, D-115); [S10] F.3: 3,630 comparisons, 0 differences; [H] §3.7 |
| 3 | RQ3: differences between methods | [P] §8.4 | Stage-10 method comparison; agreement statistics on BTC headlines | [S10] F.3; Tables 6, 8, 16 |
| 4 | RQ4: limitations of sentiment as a market signal | [P] §8.5–§8.7 | `PRICE_REPORT` indicator, flags, sensitivity views | [S10] F.3 (`PRICE_REPORT` 33 = 33); protocol deviation documented ([R] §4.5) |
| 5 | Supplementary evidence for RQ4 (EXT-01, EXT-02) | D-110, D-127, D-128, D-129 | Extension records on the frozen official population | EXT-01: 4,765 checks, 0 differences; EXT-02: golden parity 271 checks, 0 failures ([X-L]); records unchanged ([I] check 6.6) |
| 6 | Reproducibility and provenance of every reported value | NFR-003; SCI-004; STK-003; [P] §10–§11 | Run manifests, frozen experiment directory, evidence seal, run pins | [I] checks 6.1–6.9 and post-test re-check EX-4 (PASS) |
| 7 | IU Task 2: working prototype applying AI to unstructured data | IU-001 | Whole platform | [H] verdict READY FOR OWNER ACCEPTANCE (`f473a49`); Release 1.0 (`2abed49`): full regression suite 1,948 passed, 180 skipped, 1 outdated test expectation (corrected in `03bd8a2`); qualification on isolated copies with Academic PROD and DEV data for both roles; post-deployment checks on Academic PROD with the scientific fingerprint (23 entries) equal to its baseline; independent Evaluator acceptance: CONDITIONAL GO (no P0), then GO within the tested scope after the corrections ([V&V §8](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance)) |
| 8 | Functional integration of computational sentiment into a multi-agent analysis (engineering contribution) | AGT-018; D-100; D-156; D-174 | Four specialist agents and the Central AI Orchestrator | [H] §3.1–§3.3, §4 (real LLM-based executions for all five components) |
| 9 | Controlled external LLM use | D-126; D-138 – D-150; D-164 – D-169; D-177 | Data-class policy, owner gate, scoped data filter | [H] §3.3, §3.11, §3.12; [I] checks 3.1–3.6 |
| 10 | Security and role separation | SEC-010 … SEC-014; PLT-003 … PLT-005 | Authentication, sessions, route policies | [H] §3.10; [I] check 5.1 |
| 11 | Academic presentation to evaluators | D-073; D-075; D-121; D-132; D-185 – D-187; D-186; OD-P5 | Academic Presentation Mode, Evaluator role, publication approvals, academic activity record | [H] §3.9 (DEV); Release 1.0 qualification for both roles and independent Evaluator acceptance on Academic PROD ([V&V §8](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance)); EXP-01 and EXP-02 published (D-186) |
| 12 | Rights-aware multi-provider news acquisition | SYS-001; DATA-010, DATA-011, DATA-013; D-026 | News acquisition, provider registry | [H] §3.8 |
| 13 | Multi-timeframe market analysis | D-157, D-158, D-181 | Charting, market agent, timeframe-triggered analysis | [H] §3.5 |

## 6. Items deferred to Release 2 (future)

| Item | Source |
|---|---|
| Five-analyst team, including a Computational Intelligence Analyst and the full import of the prior-work market-intelligence stack | D-099, D-100; [5A] |
| Model Lifecycle Orchestrator (drift monitoring, scheduled evaluation, controlled retraining and promotion) | ADR-15 |
| Controlled comparisons of reasoning backends (deterministic and several LLM providers) under fixed roles and evidence | ADR-16 |
| Human-labelled, licensed Bitcoin headline benchmark | [R] §3.3, §10 |
| Evaluation of the incremental analytical value of the multi-agent architecture and of LLM-based assessment | D-182 (Q-7); [R] §10 |
| Weighting, voting or ensemble schemes across methods (currently not justified by evidence) | [R] §10 |
| Bring-your-own-account access | Was outside Task 2 scope (D-132); foreseen by D-185 and implemented, but switched off: not authorised for R1.0 and not tested in the independent acceptance |
