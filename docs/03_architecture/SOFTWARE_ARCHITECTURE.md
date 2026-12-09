# Software architecture

Sources: [ARCH]; [ADR]; [MS]; [IFC]; [5A]; [GOV]; [H]; [I]; [P]; [DL] D-027, D-039, D-040, D-052, D-062, D-090, D-100, D-102, D-131, D-152 – D-158, D-164, D-173, D-174, D-177, D-181, D-185 – D-187, D-186, D-194, OD-P5; [RM]; [FA]. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md). The description is functional; it does not disclose source code, thresholds, prompts or other proprietary implementation details.

## 1. Architectural principles

| Principle | Statement | Source |
|---|---|---|
| Separation of experimentation and agents | "FAIRLab separates protocol-governed scientific experimentation from agent-based financial intelligence. A dedicated experimental workflow executes the NLP, ML and DL methods and computes all statistical results deterministically; it does not use the LLM-assisted agents. The agents provide complementary contextual analysis of news, sentiment and market information, but they do not generate, evaluate or interpret the experimental evidence used to answer RQ1–RQ4. Scientific interpretation, critical evaluation and final conclusions remain the responsibility of the human researcher." | Owner clarification (D-090), mandatory statement of the report methodology |
| Deterministic first | Every analytical component has a deterministic baseline; deterministic execution is the default; LLM-based assessment is optional and never overwrites the deterministic result | D-102, D-156 |
| Extend, not replace | R1 keeps the existing agent team and extends it, rather than introducing a new team | D-100, D-102 |
| Reuse of existing mechanisms | Reuse the prior work's modular mechanisms with minimal adapters; no new plugin framework | D-039, D-040 |
| Modular monolith | Backend with clear module boundaries | [RS] NFR-005 |
| Versioned contracts and rules | Persisted entities and decision rules carry versions (for example `fairlab-orch-direction/2`); a semantic change produces a new version, and historical results are never relabelled | [RS] SW-002; D-153, D-174 |

## 2. Component overview

```mermaid
flowchart TB
  subgraph ACQ["Acquisition"]
    NA["News acquisition and provider registry"]
    MD["Market data (candle store, 7 timeframes)"]
    CAL["Economic calendar"]
    FGI["Fear & Greed"]
  end
  subgraph CLS["Classification"]
    MA["Method A at admission (rule engine)"]
    LC["Live classification (Methods B, C) via ML service"]
  end
  subgraph RES["Research (scientific core)"]
    IMP["Frozen dataset import"]
    MR["Market-reaction run (immutable)"]
    ENG["Experiment workflow (ML service)"]
    S10["Stage-10 market comparison"]
    EXT["Extension records EXT-01, EXT-02"]
    RL["AI Research Lab / Research Results / Market Reaction views"]
  end
  subgraph INT["Financial intelligence"]
    EV["Point-in-time evidence package"]
    AG["News, Market Sentiment, Macro, Market Analyst agents"]
    ORC["Central AI Orchestrator (deterministic integration)"]
    SCH["Scheduler and event engine"]
  end
  subgraph GOVN["Governance"]
    DP["Data-class policy and scoped data filter"]
    OG["Owner gate and authorisation records"]
    PI["LLM provider interface"]
    WK["Owner AI Worker client (Academic PROD)"]
    PUB["Run pins and publication approvals"]
    ACT["Academic activity record"]
  end
  NA --> MA
  NA --> LC
  MD --> EV
  CAL --> EV
  FGI --> EV
  MA --> EV
  LC --> EV
  EV --> AG --> ORC
  SCH --> AG
  AG -.->|"optional, manual, owner-only"| DP --> OG --> PI
  PI -.->|"Academic PROD: signed requests"| WK
  IMP --> MR --> S10
  ENG --> S10 --> RL
  MR --> EXT --> RL
  PUB --> RL
```

Related large diagram: [component diagram (SVG)](diagrams/uml_component.svg).

| Layer | Component | Responsibility | Reuse status |
|---|---|---|---|
| Acquisition | News acquisition | Polling of rights-cleared providers (official press feeds, GDELT metadata and others as enabled), normalisation, de-duplication into story clusters, attribution, per-provider health and back-off | Reused prior-work news pipeline with FAIRLab provider registry and rights gate (D-026) |
| | Market data | Binance spot candles for seven timeframes; one-minute bars for the market-reaction study | Reused prior-work candle store, chart and asset engine (D-036, D-038) |
| | Economic calendar | Official release schedules (FOMC, BLS) with scheduled and actual release times kept distinct | Reused vertical (D-037) |
| | Fear & Greed | Daily index with attribution; context variable only | Reused, with FAIRLab persistence (D-159) |
| Classification | Method A | Deterministic headline scoring at admission of each news item | Prior work, unchanged in scientific behaviour [P] §3, §9 |
| | Live classification ("Sentiment Intelligence") | Methods B and C classify new items through the ML service; live results are never official evidence | FAIRLab-specific (D-062) |
| Research | Frozen dataset import | Verification of the frozen 274-event package against its fingerprint and counts | FAIRLab-specific [ARCH] |
| | Market-reaction run | Event-window measures, coverage-aware baseline, base rates and flags over one-minute bars; runs are immutable and typed (DEVELOPMENT or SCIENTIFIC) | FAIRLab-specific [P] §8 |
| | Experiment workflow | Protocol execution in the ML service: data verification, Method B training and freezing, predictions of A/B/C on E1, E2 and the BTC headlines, statistics | FAIRLab-specific [P] §5–§7 |
| | Stage-10 comparison | Per-method class-conditional market reactions computed from the pinned SCIENTIFIC market-reaction run | FAIRLab-specific [P] §8.3–§8.4 |
| | Extension records | EXT-01 and EXT-02 as separate records that do not change any official result | FAIRLab-specific (D-127 – D-129) |
| | Views | AI Research Lab (benchmark, experiments, research results, live classification), Market Reaction, official vs supplementary labelling | FAIRLab-specific |
| Intelligence | Specialist agents and orchestrator | See §3–§4 | Agent team and topology reused; extensions FAIRLab-specific (§8) |
| | Scheduler and event engine | Hourly team runs, calendar- and news-triggered runs, circuit breaker; deterministic only | Reused (D-032) with FAIRLab policy (D-164) |
| Governance | Data-class policy, scoped data filter, owner gate | Decide what may leave the system and who may trigger a model call | FAIRLab-specific (D-126, D-138 – D-150) |
| | LLM provider interface | Provider-neutral reasoning interface | Reused prior-work/TradingAgents provider abstraction (D-032; ADR-16) |
| | Owner AI Worker client | On Academic PROD, the provider interface reaches the Owner's private AI resources only through the isolated Owner AI Worker (separate container with its own credential store, budgets and log); the client sends signed, non-replayable requests for manual runs started by the Owner; never used by scheduled or event-driven runs or by the Academic Evaluator | FAIRLab-specific |
| | Run pins and publication approvals | Run pins select the input of the official experiment (ADR-04); publication approvals on the official experiment pins decide which results the Academic Evaluator sees: EXP-01 and EXP-02 (D-186); EXT-01 and EXT-02 are not published in the application (OD-P5) | FAIRLab-specific (D-109, D-115, D-121) |
| Platform | Authentication, RBAC, feature registry, audit | Argon2id and TOTP, sessions, role policies, features per role, security audit; one role model for DEV and Academic PROD, including `ACADEMIC_EVALUATOR` and `ACADEMIC_USER` | FAIRLab-specific security layer (D-033) on the reused frontend (D-027) |
| | Academic activity record | Append-only record of the Academic Evaluator's activity, separate from the security audit; no secrets, entered texts or IP addresses; viewable by the Owner only; deleted manually, at the latest 12 months after the evaluation | FAIRLab-specific |

## 3. Specialist agents

R1 keeps the existing agent team: four specialist agents under the Central AI Orchestrator (D-100). The fifth-analyst design (D-099) is deferred to R2 [5A].

| Agent | Inputs (deterministic path) | Deterministic output | Optional LLM-based output | Data classes eligible for LLM (state at acceptance test) |
|---|---|---|---|---|
| **News Agent** | Operational news items, story clusters, calendar | Coverage, themes, sources; direction "not assessed" | Separate finding on material impact, compared with the deterministic baseline | Official US press material, FAIRLab instructions [H] §4 |
| **Market Sentiment Agent (NLP / ML / DL)** | Method A/B/C operational classifications, Fear & Greed | Per-method label distributions, common-item population, agreement and disagreement (valid labels only; Method A compared by its tone class, never by its market-impact score), coverage by processing state, rule band, Fear & Greed dimension; `preference_policy = NONE` | Separate finding; insufficient when only official items are eligible | FAIRLab instructions, official press material; news aggregates and Fear & Greed withheld (undecided) [H] §4 |
| **Macro Agent** | FOMC statements and minutes, calendar | Policy tone (non-directional), sections, vote | Separate finding (with an automated check that each statement is supported by the cited evidence) | FOMC text, FAIRLab instructions [H] §4 |
| **Market Analyst Agent** (designated Market Validation Agent in earlier documents) | Closed candles of the selected and higher timeframes | Multi-timeframe technical assessment (indicators, structure, levels) through reused prior-work engines; direction with a qualifier (full alignment, partial alignment, single timeframe), or conflicting, neutral or insufficient; optional technical confirmation (OD-X6) as a functional heuristic | Separate finding | FAIRLab-computed market values, FAIRLab instructions; cross-domain labels withheld (technical only) [H] §4; D-172 |

The Market Sentiment Agent extension and its computational-sentiment section are specified in [MS] §3; agreement is computed only over valid classifications, one available method never "agrees", and processing states (pending, failed, unavailable) are not classes [ADR] ADR-11b.

## 4. Central AI Orchestrator and decision authority

### 4.1 Integrated direction

The Central AI Orchestrator composes the specialist outputs deterministically under the versioned decision table D1–D6 (`fairlab-orch-direction/2`, D-174). Its inputs are the Market Analyst's technical direction (with qualifier, status and freshness) and a news-derived sentiment cluster; Fear & Greed, macro tone and technical confirmation are recorded as **context only** and never change the direction.

| Step | Situation | Integrated outcome | Recorded basis |
|---|---|---|---|
| D1 | Technical direction insufficient, missing, not valid or not fresh | Abstention (insufficient evidence) | None |
| D2 | Technical direction conflicting | Conflicting | Technical |
| D3 | Technical direction neutral | Neutral | Technical |
| D4 | Technical direction bullish or bearish; usable news-derived sentiment points the opposite way | Conflicting | Contradicted by news sentiment |
| D5 | Technical direction bullish or bearish; usable news-derived sentiment agrees | Bullish or bearish | Corroborated **by news sentiment** |
| D6 | Technical direction bullish or bearish; news-derived sentiment neutral, mixed, missing, stale or insufficient | Bullish or bearish | Technical only |

**Deterministic orchestration policy (D-194).** The integrated assessment and its decision authority are deterministic: fixed, versioned rules (the directional rules D1–D6, active on Academic PROD since 2026-12-08). Optional LLM assessments explain only and never change a deterministic output. Runs recorded before the policy keep their original state ("abstained, policy pending") and are not relabelled.

Properties (D-152 – D-155, D-173, D-174): no voting, no weights, no new thresholds; Fear & Greed agreement never counts as corroboration and is never a veto; macro tone is non-directional; "corroborated" means corroboration by news sentiment, not independent confirmation by all four specialists; abstention for insufficient evidence is preserved; no retrospective backfill. The integrated direction is an **operational research heuristic, not a scientifically validated prediction or trading strategy** (D-174). Directional markers are labelled as research output, not a recommendation or trading instruction (D-171, D-172).

### 4.2 Decision authority

| Element | Authority |
|---|---|
| Deterministic integration (D1–D6) | Determines the effective integrated direction and the chart marker [H] §4 |
| LLM-based assessments (all five components) | Findings only, **without decision authority**; they explain and never change a deterministic output; shown next to the deterministic result and marked as agreeing or disagreeing with it (D-156, D-194) |
| Trading | None. Every FAIRLab environment has trading authority NONE (D-041; [H] §3.11) |
| Scientific evidence | Neither agents nor LLM outputs can influence experiments; there is no call path between the two in either direction [ARCH]; D-090, D-091 |
| Governance changes | Only the configured owner account can activate model use, record data-class decisions or switch the runtime on; any administrator can revoke or switch off [I] check 3.6 |

## 5. Execution modes and triggers

| Trigger | Model use | Source |
|---|---|---|
| Manual run by the owner account (team run, single-agent run, timeframe-triggered run) | Per component: deterministic or LLM-based, as configured; each model call is checked individually against authorisation and data-class policy; on Academic PROD every model call goes through the isolated Owner AI Worker | D-167, D-172 (B-7), D-177; [H] §3.3 |
| Manual run by a Researcher or non-owner Administrator | Deterministic only (zero model calls observed) | [H] §3.10 |
| Scheduled run (hourly) and event-driven run (FOMC, macro event, major news) | **Never** a model call, regardless of account or stored settings | D-164; [H] §3.11; [I] check 3.4 |
| Manual run by the Academic Evaluator (own agent or team run, timeframe-triggered run) | Deterministic only; stored as the Evaluator's own PERSONAL run, isolated from other users and from the published results; the Owner's AI resources are never used, and Bring Your Own AI is switched off | D-185 – D-187; [FA] |
| Academic Presentation Mode (functional test on DEV) | No run starts | [H] §3.5, §3.9 |

**Timeframe-triggered analysis (D-181).** Seven analytical timeframes are supported (1m, 5m, 15m, 1h, 4h, 1d, 1wk; D-157). Changing the timeframe on the Overview or AI Orchestration page starts a run of the complete team on that timeframe; on an individual agent page it starts a run of that agent. A new analysis is started only if a candle of the selected timeframe has closed since the last analysis on it; otherwise the stored current result is shown. New results state the timeframe at which they were analysed; completed assessments stay immutable and are never relabelled (D-158, D-181). Mixed evidence horizons, especially on the 1m and 5m timeframes, are a documented limitation (D-174).

**Point-in-time evidence.** Each agent run assembles one evidence package with an `as_of` time; only records with an availability time at or before `as_of` are included, and only completed candles are used [ARCH] temporal semantics.

```mermaid
sequenceDiagram
  participant U as Owner (UI)
  participant C as Run controller
  participant E as Evidence package
  participant S as News / Sentiment / Macro agents
  participant M as Market Analyst agent
  participant O as Central AI Orchestrator
  participant G as Governance (policy, owner gate; Owner AI Worker on Academic PROD)
  U->>C: select timeframe or start run
  C->>C: candle of this timeframe closed since last analysis?
  alt no new candle
    C-->>U: show stored current result
  else new candle
    C->>E: build point-in-time package (available_at <= as_of)
    E->>S: evidence (parallel)
    E->>M: closed candles
    S->>O: deterministic assessments
    M->>O: technical direction and qualifier
    O->>O: D1-D6 integrated direction (deterministic)
    opt component configured LLM-based and authorised
      S->>G: request model call
      G-->>S: allowed classes only, or refusal
      S->>O: LLM finding (no decision authority)
    end
    O-->>U: persisted, immutable result
  end
```

Related large diagram: [sequence diagram (SVG)](diagrams/uml_sequence_orchestration.svg).

## 6. Unified component configuration

One component table (authorisation switch, mode, model, readiness, last execution, diagnostics) configures the five components [H] §3.4. The model selector offers only models actually discovered from the provider; in deterministic mode it is disabled while the stored preference is kept. After the initial authorisation, the owner can switch modes and models without renewed approval, deployment or developer intervention (D-168, D-177).

## 7. Scientific workflow (research layer)

[![Scientific workflow of the official experiment.](../assets/figures/fig_scientific_workflow.svg)](../assets/figures/fig_scientific_workflow.svg)

[Open full size (SVG)](../assets/figures/fig_scientific_workflow.svg)

*Scientific workflow. Own illustration.*

- The workflow executes the approved protocol in the ML service; stage 10 runs in the core application from the pinned SCIENTIFIC market-reaction run [ARCH; S10].
- An official experiment requires a write-once authorisation record that binds the protocol sha256, a locked configuration and an input pin; only one official experiment can exist [ARCH]; [S10].
- Failed items are recorded with their error and never imputed [P] §6.
- BTC classes are computed and hashed before the join with market measures; no class depends on a market measure [P] §9.

## 8. Reuse: FinTechAdvisor prior work, third-party components and FAIRLab-specific work

| Category | Components | Notes |
|---|---|---|
| **FinTechAdvisor (author's prior work, baseline `cea62b05`)** | Rule-based headline sentiment engine (Method A); news acquisition pipeline; economic calendar; Fear & Greed; candle store, chart and asset engine; technical-analysis engines used by the Market Analyst Agent and EXT-02; specialist analysts and the agent team topology; plain-JavaScript frontend; LLM provider abstraction | Reuse authorised by the owner (D-052); reused files committed unchanged first, with provenance (PROV-002, PROV-004); trading and integration-layer modules not imported (PLT-011); not a contribution of this project and not disclosed |
| **Third-party** | TradingAgents framework (inside the platform, Apache-2.0 per D-019); scikit-learn; Hugging Face Transformers; PyTorch; LangGraph; FinBERT (ProsusAI, pinned revision) | Named with version and licence in [`REFERENCES.md`](../10_references/REFERENCES.md) |
| **FAIRLab-specific (this project)** | ML service integration of Methods B and C; SEntFiN benchmark construction; Method B training pipeline; evaluation harness (metrics, paired bootstrap, exact McNemar with Holm, κ, majority baseline); market-reaction measurement, coverage-aware baseline, base rates and flags; stage-10 comparison; extension analyses EXT-01 and EXT-02; Sentiment Intelligence and AI Research Lab; computational-sentiment section of the Market Sentiment Agent; integrated direction policy D1–D6 and the deterministic orchestration policy (D-194); data-class policy, scoped data filter and owner gate; Owner AI Worker and its client; security layer (authentication, 2FA, RBAC); Academic Presentation Mode, Academic Evaluator scope and personal runs; academic activity record; run pins, publication approvals and evidence seal | Methodology documented in full in this repository; implementation not disclosed |

Sources: [R] §3.1 ("what FAIRLab developed / reused"); [MS] §2–§3; [ADR] ADR-12; D-027, D-032, D-036 – D-038, D-108.

## 9. Findings of the functional test of `f473a49` (historical)

The final acceptance test recorded ten minor findings (seven of severity S3, three of severity S4); none affects authorisation, data governance, LLM gating or scientific values [H] §1, §5:

| ID | Area | Summary |
|---|---|---|
| FR-01 | Administration, security audit | Structured audit details not rendered readably |
| FR-02 | Administration, scheduler | Capacity line not rendered readably |
| FR-03 | Administration, data providers | Stale or inconsistent provider status fields |
| FR-04 | Market Reaction | Status badge wording does not reflect the existing verified scientific run |
| FR-05 | Macro Agent, LLM claim check | A supported statement on vote counts rejected intermittently |
| FR-06 | AI Orchestration, execution timeline | Real model calls labelled with an unrecorded origin; fallback wording inconsistent |
| FR-07 | Component table | "Last execution" overwritten by later event-driven runs |
| FR-08 | Routing (Evaluator, Researcher, Academic Mode) | Typed administrative routes render the Overview without a refusal message (no administrative content shown) |
| FR-09 | AI Research Lab, Academic Mode | Masked items grouped as one syndicated headline |
| FR-10 | AI Research Lab, source labels | Raw feed titles instead of registry names; original publisher of aggregator items not attributed in Academic Mode |

The corrections were delivered in several candidates; the final check of FR-06 and DC-REF was closed on 2026-12-09 (R1-A20): FR-06 verified by its regression test and by a live Academic PROD run of Release 1.0 with a real Orchestrator LLM interpretation, labelled "LLM-assisted interpretation"; DC-REF accepted on its passed regression test, **not exercised live** through the data-classes card. Release 1.0 (`2abed49`) and its open items are listed in one place: [Release identity and status](../14_governance/RELEASE_AND_STATUS.md).
