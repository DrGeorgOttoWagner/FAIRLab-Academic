# Verification and validation

Sources: [P] §10–§11; [S10]; [H]; [I]; [X-L]; [R] header, §9, §11 row 24; [DL] D-053, D-069, D-106, D-111 – D-118, D-125, D-127, D-128, D-183. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md). Host details, account details and credentials are omitted.

## 1. Terminology

"Independently verified" in this repository and in the application denotes **independent verification within the project, performed by a separate verification process with its own implementation**, sharing no code with the FAIRLab implementation. It **does not constitute external peer review or external scientific certification** and is not described as such (owner decision Q-5, D-183; [R] header). Exact recomputation is strong evidence of correct computation; it is not an external review [R §9].

## 2. Three kinds of verification, kept apart

| Kind | Who and where | Scope | Limitation | Source |
|---|---|---|---|---|
| **1. Internal reproducibility** | FAIRLab on the private research server | Re-execution of the frozen configuration (level a); manifests and hashes | Requires the private platform and data | [P] §10 |
| **2. Independent recomputation within the project** | Separate verification process with independent code, in a separate verification environment | Recomputation of all metrics, statistics and tables from the persisted predictions (level b); independent reference models for Methods B and C (level c); recomputation of the market-reaction baseline and measures from public bars; recomputation of the extension records | Performed for the project; reported as evidence; not repeatable by third parties without the data | [P] §10 |
| **3. Functional acceptance testing** | Owner user acceptance testing and a final Human Operator Acceptance Test (HOAT) of the deployed release | Functional behaviour, roles, data governance, LLM gating, presentation, integrity of scientific evidence before and after testing | Establishes function, not analytical effectiveness | [H] |
| *Limited external verification* | Evaluators, through this repository and controlled access to the academic release | Inspection of documentation, configurations and official aggregates | The complete application is **not executable** from the academic repository | [P] §10 |

## 3. Scientific verification of the official experiment

### 3.1 Gate sequence (decision log)

The official experiment was produced under a sequence of owner-authorised gates: acceptance of the R1.0 build as scientific baseline (G-A, D-111); recording of build provenance (G-1, D-112); experimental freeze of DEV (G-2, D-113); one SCIENTIFIC market-reaction run (G-3, D-114) followed by its independent recomputation; an explicit, audited input pin (G-4, D-115); the write-once official authorisation record binding the protocol sha256 (G-5, D-116); creation of the official experiment with the exact locked configuration (G-6, D-117); and the stage-10 verification (D-118). Publication to evaluators (G-7) is a separate, not yet taken decision.

### 3.2 Stage-10 verification report (verdict PASS) [S10]

| Step | Check | Result |
|---|---|---|
| F.1 Gate evidence | Authorisation and protocol sha256 in record and manifest; run kind OFFICIAL; configuration equal to the locked preset (`config_sha256` `2bd04afc…8ede`, 13 keys) | PASS |
| F.2 Determinism | Against the previously verified reference run: all 9,383 benchmark predictions (E1 7,795 + E2 1,588) and 274 BTC predictions per method identical (labels and scores); evaluation (metrics, CIs, McNemar/Holm, κ), preprocessing, partitions and BTC classes identical. Differences only in run kind, timestamps and the Method B artefact hash (expected; §5) | PASS |
| Level (b) | Independent recomputation from the persisted predictions: item sets, gold labels, text hashes, all metrics, CIs, McNemar/Holm, κ, majority baseline | PASS, 0 findings |
| Level (c) | Predictions identical to the reference run, whose B and C predictions matched the independent reference models (B 9,657 / 9,657 labels, Δ ≤ 2.1e-7; C 9,657 / 9,657, Δ ≤ 8.4e-6; 0 near-ties) | PASS (transitive) |
| F.3 Stage 10 | Independent recomputation of the market comparison: **3,630 comparisons, 0 differences**; `PRICE_REPORT` 33 = 33 | PASS |
| Baseline and base rates | Independent recomputation of candidates, base rates, n and `COVERAGE_GAP` | PASS |
| F.4 Display | The research results view shows the persisted values (A 54.3 %, B 49.6 %, C 73.1 %; macro-F1 0.519 / 0.473 / 0.734; majority 36.2 %) | PASS |
| F.6 Post-run integrity | Images, ML code and Method A unchanged; pre-run data files unchanged except for the new SCIENTIFIC run; new files limited to the experiment directory, the authorisation record, the job file and the new Method B artefact | PASS |

Reporting notes carried from [S10]: the application text originally used the phrase "significant at the 5 % level", although the protocol fixes no α; the report uses Holm-adjusted p-values without that word (a correction of the application wording was authorised under D-122). A withdrawn minimum-detectable-effect sentence is not quoted. Exploratory runs remain non-reportable.

### 3.3 Supplementary analyses

| Record | Independent verification | Source |
|---|---|---|
| EXT-01 | All executed measures recomputed exactly: **4,765 checks, 0 differences** | [X-L] §1 |
| EXT-02 | Complete technical section reproduced byte-equal with the original engines and with an independent indicator re-implementation (**golden parity, 271 checks, 0 failures**); case selection and rule recomputed; point-in-time mutation test | [X-L] §2; [R] §6.1 |

Both records remained PASS after the limitation assessment [X-L §4].

## 4. Functional acceptance: final HOAT of DEV release `f473a49` [H]

| Item | Result |
|---|---|
| Date | 2026-12-02 |
| Protocol | HOAT v2.1 with the D-181 addendum (timeframe-triggered analysis) |
| Configuration | Desktop and 375 px mobile viewport; light and dark themes; Owner, Evaluator, Researcher and non-owner Administrator roles (temporary test accounts on DEV) |
| **Verdict** | **READY FOR OWNER ACCEPTANCE** |
| Defects | **No S1 or S2 defect.** Ten reproducible minor defects (7 × S3, 3 × S4), FR-01 … FR-10, none affecting authorisation, data governance, LLM gating or scientific values (see [`SOFTWARE_ARCHITECTURE.md`](../03_architecture/SOFTWARE_ARCHITECTURE.md) §9) |
| LLM execution evidence | Real LLM-based execution demonstrated for **all five components** (News, Market Sentiment, Macro, Market Analyst, Central AI Orchestrator) in owner-started manual runs; provenance records real executions (not simulated); deterministic results unchanged next to each LLM result; no simulated or test-model result appeared |
| Scheduled and event-driven runs | Several event-driven team runs during the test made **zero** model calls, including while all five components were configured as LLM-based |
| Scientific evidence integrity | **PASS before and after the HOAT** (§6) |
| Open exit criteria | Owner disposition of S3 items; owner acceptance itself |
| Academic PROD prerequisite (not a defect) | No G-7 publication approval is recorded, so an Evaluator currently sees methodology only and no result |

Results by functional area ([H] §3): overview and dashboard consistency; four agents and orchestrator; deterministic and LLM-based execution with persistent authorisations and mode switching; unified component configuration and model selection; technical indicators and all seven timeframes, live and historical; AI Research Lab with official results; Market Reaction; administration and multi-provider news acquisition; Academic Presentation Mode and the Evaluator role; role-based access with server-side enforcement; scheduler and system health; data-governance enforcement — all **PASS**, with the defects listed. Not tested in this round (supported by automated tests and code reading): selected revocation and re-login scenarios, deliberately not performed to avoid further authorisation changes on DEV.

**After this test.** Corrections followed in the candidates `3d054ee`, `a6d4b62`, `e680ad9` and `a9b88f0`. The targeted re-check of `a6d4b62` ended **NOT READY**, because of FR-06 only. The final check of `a9b88f0` is **open**. The current candidate and its open checks are listed in one place: [Release identity and status](../14_governance/RELEASE_AND_STATUS.md).

## 5. Reproducibility qualification of level (a)

The Method B artefact file is not byte-reproducible across ML process lifetimes (serialisation layout), while the fitted state, the predictions and the metrics are identical; the method identifier, which embeds an artefact-hash prefix, therefore also differs. Within one process lifetime, the artefact and all predictions were byte-identical. The official-run procedure accordingly compares predictions, metrics and fitted state, not artefact bytes (defect register OBS-V-22, severity S3, "no effect on results"; [P] §10; [ADR] ADR-06). This qualifies the protocol's level (a) requirement "B artefact byte-identical" to "within one process lifetime".

## 6. Evidence integrity of release `f473a49` [I]

*Historical record of 2026-12-02. `f473a49` passed the functional test; the Owner has not accepted a release yet.*

The identity and integrity check of DEV release `f473a49` ran read-only, before (2026-12-02, 16:01–16:11Z) and after (18:40Z) the HOAT, using throwaway containers without network and with read-only mounts. All seven checks passed; no defect was found.

| # | Check | Result |
|---|---|---|
| 1 | **Identity:** the deployed image is the tagged commit; all 333 shipped files byte-equal to the commit; the protocol bytes (`b6b25ec3…`) are identical in the image | PASS |
| 2 | **Diff scope:** changes since earlier candidates confined to non-scientific areas; protected paths (scientific code, protocol, reused FinTechAdvisor copies, research modules, dependency lock) unchanged; the official direction rule of the market agent unchanged | PASS |
| 3 | **Data governance (code):** policy-eligible, default-deny and hard-denied classes as decided; scheduled and event runs never call a model; governance mutations owner-only; no code-relay sign-in route | PASS |
| 4 | **Commit hygiene:** accepted committer identity; no tool co-author or branding trailers | PASS |
| 5 | **Routes:** 143 routes, two added (both read-only); public routes unchanged | PASS |
| 6 | **Official scientific evidence:** 17 files of the official experiment equal to the reference; authorisation record; SCIENTIFIC run rows; research database file hash unchanged (1 SCIENTIFIC + 4 DEVELOPMENT runs, no new run); evidence seal (1,106 entries, 0 failures, no writable file); EXT-01 and EXT-02 records content-identical with recomputing digests; governance pins and binding unchanged; no publication approval recorded | PASS |
| 7 | **Images:** pinned scientific image and rollback images present | PASS |
| EX-4 | **Post-HOAT re-check:** official, scientific, task, extension and governance fingerprints identical to the pre-HOAT state; evidence seal unchanged; no new run | PASS (5 / 5) |

Observations recorded without findings: the extension store's file hash changed only through additive verdict rows (records unchanged); SQLite side files appear while the application has the database open; full LLM operation depends on recorded owner decisions for instruction classes, as designed [I].

## 7. What functional verification does and does not establish

| Establishes | Does not establish |
|---|---|
| The platform, the four specialist agents, the deterministic Central AI Orchestrator and the owner-controlled LLM-based assessments **function as specified** | That any of them **improves analysis**, decision support or prediction; their incremental analytical effectiveness has **not been scientifically evaluated** [R §1 D, §11 row 22] |
| Role-based access, data-governance rules and LLM gating behave as decided on the tested release | Legal adequacy of the rights basis for any data class (decisions record the owner's disposition, not a legal conclusion) [GOV] |
| Displayed scientific values equal the verified references in Normal and Academic Mode [H §3.6; I] | That the scientific conclusions are correct beyond their stated claim boundaries |
| Scientific evidence was not altered by operational and LLM-based activity [I] | External reproducibility (requires controlled access to data and platform) |
| Real model calls occurred and were recorded with provenance [H §4] | Quality, faithfulness or calibration of LLM outputs |
