# End-to-end research and machine-learning pipeline

This page documents the research and machine-learning pipeline that FAIRLab Release 1.0 actually implemented, from the research question to reproducible evidence. It describes what was done, not a textbook pipeline.

- **Frozen experimental datasets** are used, never live data.
- **Only Method B is trained.** Method A is reused and Method C is pretrained.
- **Only Method B is cross-validated.** There is no separate train / validation / test split of the news data, because no model is trained on it.

Details are in the [research methodology](../04_methodology/RESEARCH_METHODOLOGY.md), which follows protocol v1.2-rc5 (approval D-080, bound by its sha256) section by section. Each section here links to it.

## 1. Pipeline at a glance

```mermaid
flowchart LR
  Q["Research questions RQ1–RQ4<br/>constructs kept apart"] --> D1
  subgraph DATA["Data (frozen before evaluation)"]
    D1["GDELT DOC 2.0 metadata<br/>2026-09-28 … 2026-11-27"] --> P1["Eligibility, de-duplication,<br/>coverage classes, flags"]
    P1 --> BTC["BTC event set<br/>274 events · 222 distinct t0"]
    FPB["Financial PhraseBank<br/>50 % agreement"] --> P2["Clean, group near-duplicates<br/>4,836 sentences"]
    SEN["SEntFiN 1.0"] --> P3["E1 7,795 · E2 1,588<br/>de-duplicated, leakage-checked"]
  end
  subgraph MOD["Methods"]
    A["A · rule-based NLP<br/>reused, unchanged"]
    B["B · TF-IDF + LR<br/>trained on FPB, frozen per run"]
    C["C · FinBERT<br/>pretrained, inference only"]
  end
  P2 --> B
  P3 --> E1["EXP-01<br/>benchmark evaluation"]
  A & B & C --> E1
  BTC --> CL["BTC classes (A, B, C)<br/>hashed before any market join"]
  A & B & C --> CL
  CL --> E2["EXP-02<br/>BTC/USDT market reaction"]
  M["Binance BTC/USDT 1-minute candles"] --> E2
  E2 --> X1["EXT-01 pre/post event"]
  E2 --> X2["EXT-02 technical context"]
  E1 & E2 & X1 & X2 --> R["Frozen records, manifests,<br/>independent verification, fingerprint"]
```

*The deterministic scientific pipeline. The operational multi-agent application (§9) reads its published results but never produces them.*

The overall research workflow is also shown in [fig_scientific_workflow.svg](../assets/figures/fig_scientific_workflow.svg). The CRISP-DM view is shown in [fig2_crispdm.svg](../03_architecture/diagrams/fig2_crispdm.svg).

## 2. Business and research understanding

**Use case.** Financial news is turned into structured evidence, and two questions are kept separate: how well sentiment methods classify financial headlines, and whether the classified sentiment of Bitcoin news is associated with the subsequent BTC/USDT market movement. Release 1 studies this for one asset, BTC/USDT.

| ID | Question | Kind |
|---|---|---|
| RQ1 | How accurately do Methods A, B and C classify financial headlines compared with independent human labels? | inferential (H0-1…H0-3: equal paired accuracy, two-sided, Holm) |
| RQ2 | Is the classified sentiment of Bitcoin news associated with the subsequent BTC/USDT return, direction, volume and volatility? | descriptive, not causal |
| RQ3 | Do the methods differ in informational value for the market? | descriptive; no claim of predictive superiority |
| RQ4 | What limits the use of linguistic sentiment as a market signal? | qualitative and descriptive |

**Constructs kept apart.** Classification accuracy, direction agreement, the expected market impact (EMI, Method A only) and the observed market reaction are different constructs. None of them is used as a stand-in for another.

**Out of scope:** LLM-based classification (D-059), fine-tuning, reinforcement learning and trading models.

**Disclosure:** the protocol is neither blind nor pre-registered. Exploratory runs on 2026-11-29 (04:31–07:16 UTC) came before its approval, as documented in the protocol §0.

Questions in full: [research objectives and questions](../01_research/RESEARCH_OBJECTIVES_AND_QUESTIONS.md).

## 3. Data understanding and acquisition

| Source | What is used | Provenance |
|---|---|---|
| GDELT DOC 2.0 API | article metadata only: URL, title, `seendate`, domain, language, source country. No article bodies | Query `(bitcoin OR btc) sourcelang:english`, mode ArtList, max 250 records, one request per UTC day, 2026-09-28 … 2026-11-27 (61 days); collected retrospectively on 2026-11-28/29; frozen 2026-11-29T02:40Z |
| Binance spot BTC/USDT | 1-minute OHLCV candles | public market data |
| Financial PhraseBank (Malo et al., 2014) | `Sentences_50Agree` (4,846 lines) | CC BY-NC-SA 3.0; used only to train Method B; not redistributed |
| SEntFiN 1.0 (Sinha et al., 2022) | headlines with entity-level labels | human-labelled benchmark for EXP-01; not redistributed |
| Crypto Fear & Greed Index | value of the previous UTC day | context variable only |
| Official release schedules (FOMC, BLS CPI, Employment Situation, PPI) | scheduled release times | flag `MACRO_RELEASE` |

**Event time.** `t0` is the time GDELT first observed the article (`seendate`, on a 15-minute grid), not the publication time: `published_at` stays empty, and the basis is recorded as `GDELT_SEENDATE`. About 20 % of the dated URLs suggest publication on the previous day. This is a documented limitation.

**Operational news is separate.** The application's live news comes from 23 enabled providers: 17 publisher RSS feeds; official releases from the Federal Reserve, ECB, SEC and GOV.UK; and the aggregators Google News and GDELT. Live news never enters the frozen experimental dataset.

**Coverage.** Each day is classed MISSING (no response), EMPTY (0 records), LOW (1–9) or COVERED (at least 10): 24 COVERED, 13 LOW, 21 EMPTY and 3 MISSING. Even a COVERED day is not a complete record of all Bitcoin news.

Details: [methodology §2](../04_methodology/RESEARCH_METHODOLOGY.md#2-datasets-provenance-and-licences), [data dictionary](../04_methodology/DATA_DICTIONARY.md).

## 4. Data preparation

### 4.1 BTC event set (EXP-02, EXT-01, EXT-02)

| Step | Remaining | Removed |
|---|---|---|
| Collected (all days) | 1,457 | — |
| Title of at least 5 tokens; headline about Bitcoin (`\b(bitcoin\|btc)\b`); domain not restricted (D-026) | 299 | 14 short, 1,001 not about Bitcoin, 143 restricted domains |
| Canonical-URL de-duplication | 296 | 3 |
| Near-duplicate titles (Jaccard ≥ 0.8, the earliest kept) | 274 | 22 |
| Check against reused fixtures and the tuning corpus | 274 | 0 |

The result is **274 eligible events with 222 distinct `t0`**; 93 events share a `t0` with another event. The counts are checked on every verification run.

**Flags.** Flags are attached to events, not used to remove them; sensitivity views exclude flagged events.

| Flag | Rule |
|---|---|
| `PRICE_REPORT` | a movement-verb pattern and a figure pattern both match (OD-14) |
| `MACRO_RELEASE` | a scheduled FOMC statement, BLS CPI, Employment Situation or PPI release within ±60 min of `t0` |
| `COVERAGE_GAP` | the interval [t0 − w, t0 + w] touches a day that is not COVERED |
| `CO_TIMED`, `OVERLAP_W`, `PRE_EVENT_NEWS` | other events at the same `t0`, inside the window, or in the pre-window |
| `MISSING_CANDLES`, `INCOMPLETE_WINDOW`, `WINDOW_BEYOND_DATA` | the market data are incomplete; nothing is interpolated |

### 4.2 Financial PhraseBank (Method B training only)

- **Lines:** `Sentences_50Agree.txt` (latin-1) has 4,846 lines.
- **Removed:** 6 exact duplicate lines, and the 4 lines of 2 texts that carry conflicting labels.
- **Result:** **4,836 sentences**: 1,361 positive, 2,871 neutral, 604 negative. Labels map by identity onto {positive, neutral, negative}.
- **Cross-validation groups:** near-duplicate sentences (Jaccard ≥ 0.8, transitive) form one group. There are 4,765 groups; 129 sentences belong to groups with more than one member. A group never spans two folds.

### 4.3 SEntFiN benchmark (EXP-01)

- **E1 (primary):** headlines with exactly one entity, 7,906 candidates → **7,795** (2,821 / 2,625 / 2,349).
- **E2 (sensitivity):** headlines with two or more entities and a unanimous label, 1,614 → **1,588**.
- **Excluded:** 1,233 multi-entity headlines with conflicting labels.
- **De-duplication over E1 ∪ E2:** Jaccard ≥ 0.8; 114 duplicates and 23 conflicting-group items removed.
- **Leakage guards:** 0 overlap with FPB at Jaccard ≥ 0.8. At run time a gate requires an empty hash intersection between the training texts and the benchmark and BTC texts.

Details: [methodology §3](../04_methodology/RESEARCH_METHODOLOGY.md#3-data-preparation), [§10 temporal leakage prevention](../04_methodology/RESEARCH_METHODOLOGY.md#10-temporal-leakage-prevention-9).

## 5. Modelling: three methods, three different roles

| | Method A · rule-based NLP | Method B · TF-IDF + logistic regression | Method C · FinBERT |
|---|---|---|---|
| Origin | reused unchanged from the author's earlier work (engine `rule-news-sentiment/1.2`; code hash pinned and checked at load) | trained in this project: exploratory runs (2026-11-29) and the official EXP-01 run (2026-11-30) | pretrained third-party model `ProsusAI/finbert`, revision `0bc2ac10…` |
| Training in FAIRLab | none | per training run on FPB: grid search, nested CV, one final refit (§5.2) | none: `trained_by_fairlab: false`, `fine_tuned: false` |
| Input | headline only | headline | headline (max 64 tokens; the longest evaluated text has 46, so nothing is truncated) |
| Output | tone class from the score below | class with the highest probability | class with the highest probability (labels read by name from the model configuration) |

Details: [Method A](METHOD_A.md), [Method B](METHOD_B.md), [Method C](METHOD_C.md).

### 5.1 Method A as implemented

- **Lexicon:** a hand-written lexicon of 47 positive and 61 negative entries. Inflected forms are listed explicitly; there is no stemming and no negation or intensifier handling.
- **Matching:** case-insensitive, whole-word; every occurrence counts.
- **Score:** with P positive and N negative hits, the tone score is s = (P − N)/(P + N), and s = 0 without hits. The headline is classed negative if s < −0.1, positive if s > 0.1, and neutral otherwise.
- **Expected market impact (EMI):** a separate rule set. It is not used for the classification metrics.

### 5.2 Method B: training, validation and freezing

| Step | Implementation |
|---|---|
| Pipeline | TF-IDF (lower case, accents removed, 1–2-grams, sublinear tf, l2 norm, no stop words) → logistic regression (balanced class weights, lbfgs, max 2,000 iterations, seed 42) |
| Grid | `min_df` ∈ {1, 2, 3} × `C` ∈ {0.01, 0.1, 1, 10, 100} |
| Model selection | `StratifiedGroupKFold(5, shuffle, seed 42)` over the near-duplicate groups, scored by macro-F1; TF-IDF fitted inside each fold; a per-fold vocabulary-leakage check; ties go to the larger `min_df`, then the smaller `C` |
| In-domain diagnostic | nested cross-validation (outer seed 43, inner grid repeated): **macro-F1 0.7357 (SD 0.0113)**; best inner configuration `min_df` 1, `C` 10 (mean 0.7329) |
| Final refit | at the end of **each** training run, the selected configuration is refitted once on all 4,836 sentences and frozen with its sha256 and a manifest (`frozen: true`) |
| Training runs | **Exploratory:** on 2026-11-29 the procedure ran in several exploratory runs (see the disclosure in §2), producing 12 frozen development artefacts; they are not results. One of them, `EXP-20261129T043153Z-bd2f47`, is the operational artefact (§5.3). **Official:** on 2026-11-30 the official EXP-01 run executed the same procedure once more and produced the official artefact `EXP-20261130T192501Z-2403df` (§5.3) |
| Use | inference only (`predict_proba`, argmax); the artefact hash is checked on load. Retraining on news or benchmark data is blocked by validation |

The 0.7357 is an **in-domain** diagnostic on the PhraseBank. It is not comparable with the external benchmark: on SEntFiN E1, Method B reached a macro-F1 of 0.473 ([EXP-01](../05_results/EXP-01_RESULTS.md)).

### 5.3 Method B: experimental artefact and operational binding

| Identity | Version | Artefact sha256 | Role |
|---|---|---|---|
| Official experimental artefact | `EXP-20261130T192501Z-2403df` | `b965a5bb…` | produced and used by the official EXP-01 run; its `cv_report.json` holds the 0.7357 |
| Operational artefact | `EXP-20261129T043153Z-bd2f47` (trained 2026-11-29 04:31 UTC in an exploratory run with the same configuration) | `818a1dd7…` | activated 2026-11-29T04:45:54Z; used for live classification and by the agents, in DEV and Academic PROD |

- **Learned parameters:** the TF-IDF vocabulary and idf weights, the logistic-regression coefficients and the intercepts of the two artefacts were compared and are **bit-identical**. Only the serialised bytes differ (a known effect, OBS-V-22).
- **Academic PROD:** its ML store does not contain the official artefact or its cross-validation report. There, the official experiment's own run log holds the CV evidence (outer folds 0.7406, 0.7510, 0.7405, 0.7185, 0.7281; mean 0.7357). The application says so instead of showing another artefact's report.
- **Owner decision D-1 (2026-12-09):** the operational binding is kept for Release 1.0. Nothing was restored, retrained or rebound.

### 5.4 Method C

FinBERT runs offline, from hash-checked files, on the CPU in float32 with deterministic algorithms and seed 42. FAIRLab never fine-tunes it, and it is never evaluated on the PhraseBank, because it was fine-tuned on that dataset.

## 6. Evaluation

### 6.1 EXP-01: comparison with human labels (RQ1)

| Item | Implementation |
|---|---|
| Benchmark | SEntFiN E1 (primary), E2 (sensitivity) |
| Metrics | accuracy, balanced accuracy, macro-F1, weighted F1, per-class precision, recall and F1, confusion matrices |
| Uncertainty | bootstrap with B = 1,000, seed 42, percentile, paired resamples; CIs for accuracy, macro-F1 and paired differences |
| Tests | exact McNemar, two-sided, Holm step-down over the three pairs (H0-1…H0-3) |
| Agreement | Cohen's κ (pairs), Fleiss' κ |
| Baseline | majority class, derived from the persisted supports |
| Official run | `EXP-20261130T192501Z-2403df`, completed 2026-11-30 19:40:42Z; `manifest.json` `a4f616b6…` |

Results: [EXP-01](../05_results/EXP-01_RESULTS.md).

### 6.2 EXP-02: BTC/USDT market reaction (RQ2–RQ4)

1. **Hand-off.** The BTC classes of A, B and C are hashed before any market data are joined; the market stage rejects class sets whose hash does not match.
2. **Windows.** w ∈ {5, 15, 30, 60, 240} minutes, window [t0, t0 + w), pre-window [t0 − w, t0).
3. **Measures.**
   - Return: close of the last bar ÷ open of the first − 1.
   - Volume ratio: window volume ÷ pre-window volume.
   - Volatility ratio: standard deviation of the 1-minute log returns, window ÷ pre-window.
   - Maximum favourable and adverse excursion.
4. **Baseline.** 15-minute grid times on COVERED days with no collected record within ±w and complete windows. They are drawn 1:1 against the complete event windows with seed 42 + w; the candidate pools are 1,694 / 1,165 / 945 / 747 / 294.
5. **Base rates.** All grid times in the period with a complete window and a non-zero return.
6. **Direction agreement.** Per class, against the share of up or down moves; pooled, against the class-weighted mix. Flat returns and non-directional classes are excluded and counted.
7. **Statistics.** Exploratory bootstrap CIs (B = 1,000, seed 42). **No hypothesis tests.**
8. **Sensitivity views.** Without `PRICE_REPORT`, per method and class; and without flagged events. The combined view of protocol §8.6 is missing, a deviation documented in [methodology §7.7](../04_methodology/RESEARCH_METHODOLOGY.md#77-sensitivity-views-86).
9. **Context.** The Fear & Greed value of the previous day.
10. **Pin.** The official SCIENTIFIC run `c366c5de…` is pinned (`RunPin@1` / `ExperimentInputBinding@1`); it is never replaced by a later run.

Results: [EXP-02](../05_results/EXP-02_RESULTS.md).

### 6.3 Supplementary investigations EXT-01 and EXT-02

| | EXT-01 · before and after the first observation | EXT-02 · historical technical context |
|---|---|---|
| Question | does the market move before `t0` (anticipation)? | do the deterministic technical indicators at `t0` confirm or contradict the news tone? |
| Method | pre-event return over [t0 − w, t0); pre-window base rates; pseudo-event baseline; anticipation share; pre/post sign contingency. Variants: all events, without `PRICE_REPORT`, without `CO_TIMED`/`OVERLAP_W`, without `PRE_EVENT_NEWS`. No tests | the unchanged technical engines read only closed candles up to `t0` (1h → 4h → 1d, newest 1,000 bars). Outcome-blind selection: two events per Method A tone stratum, excluding flagged events. The confirm/contradict rule is fixed in advance; a mutation test shows that future bars change nothing |
| Record | `520b893c…` | `f91590d0…` |
| Basis | official run `c366c5de`; computed 2026-12-01 09:29Z; authorised OD-X1 (D-127) | same run and time; OD-X2 (D-128) |
| Verification | 2 PASS verdicts; latest: exact recomputation, 0 differences | 2 PASS verdicts; latest: exact recomputation, 0 differences |

**Publication.** EXT-01 and EXT-02 were executed and independently verified. They are supplementary research and are documented here in FAIRLab-Academic ([EXT-01](../05_results/EXT-01_RESULTS.md), [EXT-02](../05_results/EXT-02_RESULTS.md)). Their detailed results are not published in the Academic Evaluator application; the Owner retains authorised access. See [release and status](../14_governance/RELEASE_AND_STATUS.md).

## 7. Verification and reproducibility

- **Manifests.** Every experiment directory is frozen with a manifest. It records the dataset and model hashes, the configuration, the seeds (global 42, partition 42, nested 43, bootstrap 42, torch 42), package versions, hashes of the ML code, the hash of the BTC classes and the market run hash.
- **Official-run gate.** An official run needs a one-time, immutable authorisation record and the locked preset; only one official run is allowed.
- **Integrity.** The official results are covered by a 23-entry scientific fingerprint (official experiment files, governance record, the pinned market-reaction run). Academic PROD checks the integrity of the official results at every start and fails closed. The fingerprint matched its baseline in DEV and Academic PROD after the final deployment on 2026-12-09.
- **Reproduction levels (protocol §10).**
  - (a) Repeating the published numbers from the published tables.
  - (b) Exact recomputation from the frozen inputs. For EXP-01 stage 10: 3,630 comparisons, 0 differences.
  - (c) Re-inference from the frozen models. Methods B and C each reproduced 9,657 of 9,657 predictions.
- **What outsiders can reproduce:** the licensed datasets and model artefacts are not redistributed. Level (a) is possible from this repository. Levels (b) and (c) need the private evidence store.

Details: [reproducibility and traceability](../08_reproducibility/REPRODUCIBILITY_AND_TRACEABILITY.md), [verification and validation](../06_verification/VERIFICATION_AND_VALIDATION.md).

## 8. Relationship to CRISP-DM

| CRISP-DM phase | Real counterpart in FAIRLab R1 |
|---|---|
| Business understanding | research questions, constructs, claim boundaries (§2) |
| Data understanding | licence checks, coverage classes, truncation check, dataset card (§3) |
| Data preparation | eligibility, de-duplication, flags, FPB and SEntFiN preparation (§4) |
| Modelling | **only Method B is trained**; A and C are applied as they are (§5) |
| Evaluation | EXP-01, EXP-02, EXT-01, EXT-02, independent verification (§6–7) |
| Deployment | the frozen models serve the research application in DEV and Academic PROD; the experiment results are published read-only to the Academic Evaluator (EXP-01, EXP-02) |

The project used CRISP-DM as an orientation, not as a strict waterfall; [methodology §1](../04_methodology/RESEARCH_METHODOLOGY.md#1-process-model-crisp-dm-mapping) has the mapping with its iterations.

## 9. Scientific pipeline and operational multi-agent application

| | Scientific pipeline | Operational application |
|---|---|---|
| Produces | the official evidence: EXP-01, EXP-02, EXT-01, EXT-02 | live analyses of current news and market data |
| Components | ML service (A, B, C), the Market Reaction engine, the extension engines | four specialist agents, the Central AI Orchestrator, optional LLM assessments |
| Determinism | deterministic, versioned, hashed, independently verified | the agents and the Orchestrator's integrated assessment are deterministic (D-194); optional LLM assessments explain and never change a deterministic output |
| LLM use | **none**; no LLM call exists in these pipelines, and LLM classification is excluded by the protocol | Owner only, on explicit request, through the isolated Owner AI Worker; never available to the Academic Evaluator; Bring Your Own AI exists but is switched off |

**The official experimental evidence was not generated by an LLM or by the Central AI Orchestrator.** The application reads the published results and presents them next to its live analyses, in the "Scientific methodology and published evidence" sections of the agent pages.

See [agents and Orchestrator](AGENTS.md) and the [system architecture](../03_architecture/SYSTEM_ARCHITECTURE.md).

## 10. Limitations of the pipeline

- **One asset and a short period.** One asset (BTC/USDT), two months, 274 events.
- **Event time.** `t0` is GDELT's first observation, not the publication time, on a 15-minute grid.
- **No human labels for Bitcoin.** EXP-02 compares methods against market movement, not against a ground truth.
- **Small groups.** Small class groups after the sensitivity filters; the combined sensitivity view is missing; there are no hypothesis tests in EXP-02.
- **Method B did not transfer.** In-domain 0.736 versus external 0.473.
- **Method A is simple.** A hand-written lexicon without negation handling.
- **Distinct Method B artefacts.** The operational and official artefacts are distinct (§5.3); the official artefact is absent from the Academic PROD ML store.
- **Licensed data.** Licensed datasets are not redistributed, which limits outside reproduction.

All limitations: [scientific limitations](../07_limitations/SCIENTIFIC_LIMITATIONS.md).

*Sources: protocol v1.2-rc5 (D-080) and the historical protocol v1.1; the dataset card of package HO-002-D1; the FAIRLab source at the Release 1.0 baseline (`2abed49`); CC#2 verification of 2026-12-09.*
