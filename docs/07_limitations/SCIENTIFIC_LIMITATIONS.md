# Scientific limitations and threats to validity

Sources: [R] §4.5, §9; [P] §0, §5.4, §7, §8.5–§8.7, §9, §10, §13; [T-A2] Tables 18, 21; [X-L]; [DL] D-059, D-061, D-182. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md).

## 1. Threats to validity

| Threat | Type | Effect | Source |
|---|---|---|---|
| Domain shift (SEntFiN: Indian equity headlines 2011–2015, entity-level labels; BTC headlines 2026) | External validity | Generalisation of EXP-01 results to cryptocurrency news has not been established | [R] §9 |
| Annotation-framework differences (FPB sentence-level vs SEntFiN entity-level; a shared author) | Construct validity | May favour methods trained on FPB-style labels in unknown ways | [R] §9; [P] §5.1 |
| FinBERT pretraining overlap (Reuters TRC2-financial is not public) | Internal validity (contamination) | Not excluded, though implausible; BERT's general pretraining corpora disclosed generically | [P] §5.4 |
| No human-labelled BTC ground truth | External validity | Inter-method agreement on BTC headlines says nothing about accuracy there | [R] §3.3 |
| Not blind, not pre-registered (exploratory runs observed before approval) | Internal validity | Mitigated by the documented chronology and by methodological choices fixed before any result; disclosed | [P] §0; [R] §9 |
| First observation ≠ publication; 15-minute resolution | Construct and internal validity | Event-time error; the 5- and 15-minute windows are at or below the resolution; anticipation not identifiable | [P] §9; [R] §5 |
| GDELT coverage (24 of 61 days fully covered; 13 low coverage, 21 empty responses, 3 missing) | Selection | Events and baseline depend on coverage; the coverage-aware baseline mitigates but does not remove the effect | D-061; [R] §9 |
| Dependence (222 distinct `t0` for 274 events; overlapping windows; co-timing) | Statistical conclusion validity | Item-level bootstrap CIs are anti-conservative; effective sample size smaller than n; no clustered or block resampling | [P] §8.7 |
| Residual headline clustering in EXP-01 | Statistical conclusion validity | Item-level CIs and McNemar may be somewhat narrow | [P] §7 |
| Small directional samples (B negative n 9; EMI bullish n 10, bearish n 13) | Statistical conclusion validity | Wide CIs; unstable shares | [R] §9 |
| Multiple comparisons (65 reported comparisons; 45 or more cells per table; no correction in EXP-02) | Statistical conclusion validity | Some isolated "interesting" cells are expected without a systematic effect | [R] §9; [T-A2] Table 21b |
| One market regime (two months, mostly declining) | External validity | Drift dominates longer windows; no generalisation across regimes | [R] §9 |
| Endogeneity (33 price-report headlines) | Internal validity | Some news follows prices | [T-A1] Table 12 |
| Simple returns without an abnormal-return model | Construct validity | Market-wide moves are not removed | [R] §4.1 |
| Uncontrolled confounders (market-wide drift; concurrent macro news flagged only for scheduled FOMC, CPI, Employment and PPI releases within ±60 minutes; other assets; crypto-specific events not in GDELT) | Internal validity | Description only; no adjustment model | [R] §4.1 |
| Supplementary analyses defined after the protocol | Internal validity | EXT-01 and EXT-02 are hypothesis-generating only; six EXT-02 cases do not generalise | [R] §9 |
| EXT-01 defines no pre-event volume or volatility measure; EXT-02 stores no individual indicator values | Scope | Design properties; no stated finding depends on them | [X-L] |
| Economic significance not assessed | Construct validity | No transaction-cost or execution model; no trading interpretation possible | [R] §4.3 |
| Verification performed within the project (separate verification process and implementation) | Reliability of verification | Exact recomputation is strong evidence of correct computation; it is not external peer review or external certification | [R] §9; D-183 |
| Limited external verifiability | Reliability | The complete application is not executable from the academic repository; data, Method A and the market-reaction implementation are not distributed | [P] §10, §13 |

## 2. Protocol deviation: the combined sensitivity view of §8.6 was not executed

| Question | Finding | Source |
|---|---|---|
| What does the approved protocol require? | Protocol rc5 §8.6 requires "results without the v1.1 flagged set ∪ `COVERAGE_GAP` ∪ `PRICE_REPORT`", i.e. one combined exclusion view of the §8.3 tables; §8.5 also requires the `PRICE_REPORT` share per method class "together with all §8.3 tables without flagged items" | [P] §8.5–§8.6; [R] §4.5 |
| Origin of the wording | The implemented draft (1.2-draft.1) specified separate views ("with and without flagged items, in addition to the v1.1 flagged set"). rc1 introduced the combined wording; the rc2 alignment rule listed five alignments, and §8.6 was not among them, so the combined wording remained in rc2 … rc5. The approved text and the implemented text therefore differ | [R] §4.5 |
| Was the combined view implemented, executed or persisted? | **No.** The official-run code builds an all-events group, per-class groups, "without `PRICE_REPORT`" (per class and for direction agreement) and "without flagged items" (all events only). No group excludes the flagged set and `PRICE_REPORT` together, and no per-class or direction-agreement view excludes the flagged set. The official record contains exactly these groups | [R] §4.5 |
| Did verification detect it? | The stage-10 verification recomputed the implemented views exactly (3,630 comparisons, 0 differences); it verified the implementation, not the §8.6 wording, and did not detect the omission | [R] §4.5 |
| Classification | A **protocol deviation (omission)**: the §8.6 combined view, and a flagged-set view per method class and for direction agreement, were not executed. No result was changed or selectively reported because of it. The omitted view is **not generated retrospectively** (owner decision Q-4, D-182) | [R] §4.5 |
| What exists instead | (1) Without `PRICE_REPORT`: per method, class and window, including direction agreement (Tables 16–17). (2) Without flagged items: all events per window, n 166 / 142 / 101 / 52 / 4 at 5 / 15 / 30 / 60 / 240 minutes (Table 18) | [T-A2] Tables 16–18 |

**Consequence.** The deviation **limits the robustness assessment of the class-level results under the simultaneous exclusion** of dependent, coverage-affected and price-report events: how the class-level descriptive results would behave under that joint exclusion is **unknown**. No claim is made about what the missing analysis would have shown. The small size of the separate unflagged view (52 events at 60 minutes and 4 at 240 minutes, before any `PRICE_REPORT` removal) indicates that a combined class-level view would have rested on very small numbers. The deviation **does not automatically invalidate the separately computed and verified results**, which remain the official values of their own definitions; it must be stated wherever the sensitivity views are described, and the robustness claim "results are robust to excluding flagged and price-report events together" is classified as **not investigated** ([`CLAIMS_AND_EVIDENCE_MATRIX.md`](../05_results/CLAIMS_AND_EVIDENCE_MATRIX.md), row 17).

## 3. Limitations that are not measurable (disclosed) [P §8.5]

Publication vs first observation; endogeneity of news to prices; one two-month regime; GDELT coverage.

## 4. Reproducibility and provenance limitations

| Limitation | Content | Source |
|---|---|---|
| Method B artefact bytes | Not byte-reproducible across ML process lifetimes; fitted state, predictions and metrics identical; byte identity holds within one process lifetime | Defect register OBS-V-22; [ADR] ADR-06; see `../06_verification/` §5 |
| Historical egress audit gap | The egress-gate decision lines of the original dataset and model acquisitions were not retained; the acquisitions are evidenced by job records at pinned revisions and verified file hashes; persistent auditing applies from then on | D-075; [P] §17 |
| Pinned extension image | Exact reproduction of the EXT-01 and EXT-02 records requires the pinned image in which they were computed, because later code changed presentation functions | [X-L] observation L2-1; [I] check 7.1 |
| Platform differences | Method B labels identical across platforms, probabilities within 1e-6; Method C labels identical apart from counted near-ties (none observed) | [P] §10 |

## 5. Limitations of the engineering contribution

- The multi-agent architecture, the integrated direction (D1–D6) and the LLM-based assessments are functionally verified but **not scientifically evaluated**; the integrated direction is an operational research heuristic, not a validated prediction or trading strategy (D-174; [R] §7).
- The external LLM provider basis rests on the owner's documented assessment of the published provider terms (D-179); in Release 1.0 the provider is used only in Owner-started runs, on Academic PROD through the isolated Owner AI Worker, never for the Academic Evaluator; Bring Your Own AI is switched off and was not tested; open rights questions on publisher content remain unresolved, and the corresponding data classes stay denied (D-144, D-151).
- Mixed evidence horizons, especially on the 1-minute and 5-minute timeframes, are a documented limitation of the integrated direction (D-174).
- The Macro Agent's confidence and uncertainty are coarse rule-based levels, not calibrated probabilities and not validated predictive performance, and they are not adjusted for a news-only basis.
- The live news-impact snapshot of the application is computed from the 400 most recent news items of all research targets and can count fewer items than an agent analysis (accepted for Release 1.0, FA-D2; improvement deferred to R2).
- Live classification and the agents use an operational Method B artefact that is distinct from the official experimental artefact, with bit-identical learned parameters; the official artefact is absent from the Academic PROD ML store (accepted for Release 1.0, FA-D1; [Method B](../11_methods/METHOD_B.md)).
- Displayed percentages round half to even on exact ties, like the official tables (for example 10/32 = 31.25 % is shown as 31.2 %).
