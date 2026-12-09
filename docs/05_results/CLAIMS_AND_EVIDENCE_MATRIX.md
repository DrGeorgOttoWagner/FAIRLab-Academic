# Scientific claims and evidence matrix

Source: [R] §11 (scientific claims and evidence matrix v1.1), reproduced with its classifications and defensible wordings unchanged; source keys adapted to this repository ([Source keys](../14_governance/SOURCE_KEYS.md)). Owner disposition: D-182 (corrections SC-01 … SC-07 applied in v1.1).

## Categories and classifications

| Category | Meaning |
|---|---|
| **EB** | Empirical benchmark performance (RQ1) |
| **MR** | Descriptive market-reaction observation (RQ2–RQ4) |
| **TC** | Illustrative technical-context evidence (EXT-02) |
| **SE** | Software engineering verification |
| **RH** | Research hypothesis for Release 2 |

Classifications: **Supported**, **Partially supported**, **Descriptive observation only**, **Inconclusive**, **Not investigated**, **Unsupported**.

"Independently recomputed" and "functionally verified" refer to independent verification within the project, by a separate verification process and implementation. They do not denote external peer review or external scientific certification (D-183; [R] header).

## Matrix

| # | Cat. | Claim | RQ | Experiment | Exact evidence | Source | Strength | Limitations | Use in IU report | Defensible wording |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | EB | FinBERT has the highest overall agreement with the human labels | RQ1 | EXP-01 | E1 acc 73.1 % [72.1, 74.2] vs 54.3 % / 49.6 %; macro-F1 0.734 vs 0.519 / 0.473; Δ C−A +18.9 pp [+17.5, +20.1], C−B +23.6 pp [+22.3, +24.8]; p_Holm 1.4 × 10⁻¹⁶¹, 1.7 × 10⁻²⁴⁶ | [T] Tables 1, 5 | **Supported** | Benchmark domain; no α fixed (Q-1) | Yes (central) | "On SEntFiN E1, FinBERT agreed with the human labels considerably more often than the other methods (73.1 % vs 54.3 % and 49.6 %); exact McNemar tests with Holm adjustment gave p = 1.4 × 10⁻¹⁶¹ (A–C) and 1.7 × 10⁻²⁴⁶ (B–C)." |
| 2 | EB | FinBERT is best on every metric and class | RQ1 | EXP-01 | A negative precision 0.902 vs C 0.770; A neutral recall 0.924 vs C 0.752 | [T] Table 3 | **Unsupported** (SC-01) | — | Avoid | "FinBERT had the highest accuracy, balanced accuracy, macro-F1 and per-class F1; the rule engine had higher negative precision and neutral recall." |
| 3 | EB | The rule engine is a high-precision, low-recall classifier | RQ1 | EXP-01 | Precision 0.902 neg / 0.819 pos; recall 0.278 / 0.409; 72.6 % predicted neutral vs 33.7 % human | [T] Tables 1, 3 (*derived* shares) | **Supported** | — | Yes | as stated |
| 4 | EB | The ordering is stable on the sensitivity population | RQ1 | EXP-01 | E2 acc 68.8 / 61.3 / 56.4 %; macro-F1 0.683 / 0.548 / 0.506 | [T] Table 2 | **Supported** (descriptive; no tests on E2) | E2 is within the same corpus, 46.5 % neutral; not an independent replication | Yes | "The ordering was the same on E2, a sensitivity population from the same corpus." |
| 5 | EB | The rule engine outperformed the FPB-trained TF-IDF model | RQ1 | EXP-01 | +4.7 pp [+3.5, +6.1]; +0.045 [+0.031, +0.062]; p_Holm 3.3 × 10⁻¹² | [T] Table 5 | **Supported** | Benchmark domain | Yes | "The rule engine was modestly but consistently more accurate than the TF-IDF model trained on FPB." |
| 6 | EB/RH | The B–C gap is caused by contextual pretraining | RQ1 | — | Same FPB label source, different representation and pretraining | [P] §3, §5 | **Partially supported** as consistency; cause **not investigated** (no ablation) | TRC2 overlap not excludable; fine-tuning subset unknown | Yes, as a hypothesis | "The gap is consistent with differences in representation, pretraining and fine-tuning; no ablation isolated their contributions." |
| 7 | EB | Benchmark performance generalises to Bitcoin news | RQ1/RQ4 | — | No BTC ground truth; BTC Fleiss' κ 0.106 vs 0.244 | [T] Table 6 | **Not investigated** (not established) | No human labels for BTC | Yes, as a limitation | "Generalisation of benchmark classification performance to cryptocurrency news has not been established." |
| 8 | EB | The methods agree much less on BTC headlines | RQ3/RQ4 | EXP-01/02 | κ A–B 0.009, A–C 0.297, B–C 0.038; 6 of 274 polar by all three | [T] Table 6; [T-A2] Table 21 | **Descriptive observation** | Says nothing about accuracy | Yes | as stated |
| 9 | EB/RH | Disagreement is a calibrated uncertainty indicator | — | — | — | — | **Not investigated** | — | Avoid | "Inter-method disagreement is observable; its value as an uncertainty indicator has not been established." |
| 10 | EB | Combining methods improves classification | — | — | No ensemble evaluated | — | **Not investigated** | — | Avoid | — |
| 11 | MR | Sentiment class is robustly associated with subsequent BTC direction | RQ2 | EXP-02 | Pooled agreement mostly within a few points of base rate; changes across windows | [T] Table 8 | **Inconclusive**: this study did not establish a robust, consistent association | No tests by design; dependence; multiplicity; resolution | Yes | "This study did not establish a robust, consistent directional association within its dataset and design; isolated windows departed from the base rate." |
| 12 | MR | Highest observed pooled agreement | RQ3 | EXP-02 | B 5 min 62.8 % [46.5, 76.7] (n 43) vs 49.8 % | [T] Table 8 | **Descriptive observation only** | Small polar n; below resolution; CI includes base | Appendix | "The highest single value (B, 5 min) rests on 43 events and a window below the timestamp resolution." |
| 13 | MR | FinBERT's classes show the most notable pattern vs base rate | RQ3 | EXP-02 | C 59.5 % [50.8, 68.3] (15 min), 61.1 % [53.2, 69.0] (30 min) vs 50.3 / 50.1 %; 47.6 % at 60 min; without PRICE_REPORT 58.2 % / 59.2 % with CIs including base | [T] Table 8; [T-A2] Table 16 | **Descriptive observation only** | Window-dependent; PRICE_REPORT-sensitive | With caveats | "FinBERT's classes showed agreement above the base rate at 15 and 30 minutes but not at 60 minutes; no consistent superiority is claimed." |
| 14 | MR | Classification accuracy translates into market informational value | RQ1/RQ3 | — | — | [P] §1 claim boundary | **Not investigated** (inference excluded by protocol) | — | Avoid | — |
| 15 | MR | Post-event returns are small | RQ2 | EXP-02 | Medians mostly within ±0.1 % up to 60 min; all events −0.110 % at 240 min; baseline −0.357 % | [T] Tables 9, 11 | **Descriptive observation** | Simple returns; drift | Yes | "Median returns were a few basis points; economic significance was not assessed." |
| 16 | MR | Volume and volatility around news events | RQ2 | EXP-02 | Ratios ≈ 1 in most cells; C positive 60 min volume 1.29 [1.08, 1.47] vs baseline 0.92 [0.86, 0.97]; 5-min volatility 1.18 [1.07, 1.31] (all events) vs baseline 1.11 [1.01, 1.23] | [T-A2] Tables 13–15 | **Descriptive observation only** | Dependence; multiplicity | Yes, concise (Q-2); full tables in appendix | "Median volume and volatility ratios were close to one for most classes; a few classes showed higher median volume than the baseline. No inference was made." |
| 17 | MR | Results are robust to excluding flagged and price-report events together | RQ2–RQ4 | — | Combined view not executed | [R] §4.5 | **Not investigated** (protocol deviation) | — | Disclose | "The combined exclusion view specified in the protocol was not executed; two separate sensitivity views are reported." |
| 18 | MR | Markets anticipate Bitcoin news | RQ4 | EXT-01 | 3 of 75 intervals exclude their reference value | [X] | **Inconclusive** | First observation ≠ publication | Yes (supplementary) | "No systematic pre-event movement in the class direction was observed relative to the first GDELT observation; anticipation cannot be assessed with these timestamps." |
| 19 | MR/TC | Some news follows prices | RQ4 | EXP-02 / EXT-02 | 33 PRICE_REPORT headlines; pre-event moves +21 to +65 bp in several cases | [T-A1] Table 12; [X] | **Descriptive observation** | Six cases only | Yes | as stated |
| 20 | TC | Technical timeframes often conflict | RQ4 | EXT-02 | 5 of 6 cases MIXED_CONFLICTING | [X] | **Descriptive (illustrative)** | Not a sample | Yes (supplementary) | "In five of the six pre-selected cases, daily, 4-hour and 1-hour directions included both bullish and bearish timeframes." |
| 21 | TC | Technical context improves predictive accuracy | — | — | — | — | **Not investigated** | — | Avoid | — |
| 22 | SE | The platform, agents, Orchestrator and LLM assessments function as specified | — | UAT, HOAT, R1.0 qualification | Final HOAT on `f473a49`: no S1/S2 defect; real LLM executions for all five components. Release 1.0 (`2abed49`): full regression suite, qualification of both roles on isolated DEV and Academic PROD data copies, post-deployment checks; independent Evaluator acceptance GO after the final corrections ([V&V §8](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance)) | [H] | **Supported** (functional verification) | Function, not analytical effectiveness | Yes (engineering) | "Functionally verified; incremental analytical effectiveness not scientifically evaluated." |
| 23 | RH | Multi-agent integration or LLM assessment improves analysis | — | — | — | — | **Not investigated** | — | Avoid; state as R2 direction | "Evaluating the incremental analytical value of the multi-agent architecture is the primary direction for future research." |
| 24 | SE | Results are exactly reproducible | — | All | Exact recomputation of all metrics and tables; 3,630 stage-10 comparisons, 0 differences; integrity seal unchanged | [T] header; [I] | **Supported** | Within the project; not external peer review | Yes | "All reported values were independently recomputed exactly by the project's separate verification process." |
| 25 | — | News sentiment has no market value | — | — | — | — | **Unsupported** (absence of robust evidence is not evidence of absence) | — | Avoid | — |
| 26 | — | News sentiment supports trading decisions | — | — | — | — | **Not investigated**; no supporting evidence | — | Avoid | — |

## Wording rules derived from the matrix ([R] §12–§13)

- Never write "significant" (no α is fixed), "predicts", "causes" or "outperforms the market".
- Avoid claims of prediction, causality or trading value; FinBERT's market superiority; multi-agent or LLM effectiveness; generalisation from six cases; any wording implying external peer review or certification; "news sentiment has no market value".
- State the protocol deviation of §8.6 (row 17) wherever the sensitivity views are described.
- Present the platform, agents and LLM features as engineering contributions whose analytical value was not evaluated (rows 22–23).
