# Cross-experiment synthesis

Sources: [R] §1, §7, §8 (binding wording); [T]; [T-A2]; [X]. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md). Values are those of the individual result files; nothing is recomputed here.

## 1. Evidence base

| Experiment | Status | Contributes to |
|---|---|---|
| EXP-01 Comparative NLP / ML / DL evaluation | Official (protocol rc5), independently verified within the project | RQ1 fully; RQ4 indirectly (domain-shift evidence through inter-method agreement on BTC headlines) |
| EXP-02 News market reaction | Official (protocol rc5), independently verified within the project | RQ2, RQ3 (descriptive); RQ4 (structured indicators) |
| EXT-01 Pre/post event windows | Supplementary, independently verified within the project | RQ4 (timing, endogeneity); qualifies EXP-02 |
| EXT-02 Historical technical context | Supplementary, independently verified within the project; six illustrative cases | RQ4 (context); illustrates the multi-dimensional design rationale; no generalisation |

Source: [R] §2.6.

## 2. Synthesis by question ([R] §7)

1. **Does better linguistic classification imply better market interpretation?** Not established. FinBERT is far better on human labels (EXP-01), but its market agreement is inconsistent across windows, and the highest single pooled value belongs to Method B at 5 minutes (EXP-02); the protocol keeps the two constructs apart.
2. **Linguistic sentiment, expected market impact and realised movement are distinct.** Linguistic sentiment is the tone of the text towards the entity from an investor perspective (measured against human labels in EXP-01). Expected Market Impact is Method A's separate rule-based judgement of likely market direction (only 23 directional of 274). Realised movement is what BTC/USDT did after `t0`. Polar tone is frequent, directional EMI is rare, and neither aligns robustly with realised movement.
3. **Method disagreement is large and domain-dependent.** Fleiss' κ 0.244 on the benchmark and 0.106 on the BTC headlines; only 6 of 274 BTC headlines are classed polar by all three methods. Disagreement is a measurable signal of ambiguity, and it changes which events enter any class-based analysis; its value as a calibrated uncertainty indicator has not been established.
4. **News timing.** First observation is not publication; the 5- and 15-minute windows are at or below the resolution; pre-event moves are small on average (EXT-01) but large in individual cases (EXT-02); 33 of 274 headlines report moves that had already happened.
5. **Timeframes.** Market-reaction results change sign between windows; technical directions disagree across daily, 4-hour and 1-hour timeframes in 5 of 6 cases.
6. **Technical context** is illustratively important (EXT-02); its incremental value is untested.
7. **Limitations of using news sentiment alone:** domain shift, method disagreement, endogeneity (price reports), timing uncertainty, co-timing and overlap, drift-dominated longer windows, small directional samples.
8. **Does the evidence support FAIRLab's multi-agent design rationale?** It supports the **premises** (single-source sentiment is insufficient; methods disagree; timing and context matter). It does **not** test the architecture.

## 3. Scientifically evaluated vs functionally implemented

| Scientifically evaluated in R1 | Only functionally implemented and verified (not scientifically evaluated) |
|---|---|
| The three classification methods (EXP-01) | The four specialist agents and their outputs |
| The class-conditional market reactions (EXP-02) | The deterministic Central AI Orchestrator and its direction table (D1–D6) |
| Pre-event movement (EXT-01) | Technical directional markers and historical replay variants |
| Six technical-context illustrations (EXT-02) | The rules of the Market Analyst, Macro and News agents |
| | The LLM-based assessments (real executions, Owner only; on Academic PROD through the isolated Owner AI Worker) |
| | Data governance and presentation modes |

**Individual methods vs the complete system.** Empirical support in R1 exists only for statements about individual classification methods (against human labels) and about descriptive class-conditional market reactions. **No R1 experiment evaluates the complete multi-agent system**, its integrated direction or its LLM component; the functional acceptance test verifies function, not analytical effectiveness [R §7].

## 4. Validated knowledge and remaining hypotheses ([R] §8)

| Statement | Status |
|---|---|
| FinBERT classifies financial headlines much more accurately than the rule engine and the FPB-trained TF-IDF model on SEntFiN (E1, E2) | **Validated** (EXP-01) |
| The rule engine outperforms the FPB-trained TF-IDF model on SEntFiN | **Validated** (EXP-01; modest margin) |
| A and B fail mainly by labelling polar headlines neutral | **Validated** (confusion matrices) |
| Methods disagree strongly on Bitcoin headlines | **Validated** (κ on BTC; descriptive, no BTC ground truth) |
| This study did not establish a robust, consistent association of any method's classes with subsequent BTC direction in this period | **Descriptive observation** (EXP-02, no tests by design; not evidence of absence) |
| Classification accuracy does not translate into market agreement | **Inconclusive** (not testable under the protocol; observed pattern inconsistent) |
| Markets do not anticipate Bitcoin news | **Inconclusive** (EXT-01 consistent with no anticipation at first-observation resolution only) |
| Technical context helps interpret news | **Illustration only** (EXT-02) |
| Multi-agent integration improves analysis | **Not investigated** |
| LLM-based assessment improves analysis or prediction | **Not investigated** (real execution verified only) |
| News sentiment predicts BTC returns or supports trading | **Not investigated**; no R1 evidence supports it |

## 5. Strongest and most important negative or inconclusive findings ([R] §7)

**Strongest findings:** C > A > B in overall agreement with human labels on E1, with large margins and the same ordering on E2; the rule engine's high-precision, low-recall profile; the rule engine performing better than the FPB-trained TF-IDF model on the benchmark; much lower inter-method agreement on BTC headlines than on the benchmark; the separation of linguistic sentiment, expected impact and realised reaction.

**Most important negative or inconclusive findings:** this study did not establish a robust, consistent directional association; classification superiority did not demonstrably translate into market agreement; anticipation is not identifiable with first-observation timestamps; generalisation to cryptocurrency headlines has not been established; the multi-agent system and the LLM assessments were not scientifically evaluated; the protocol's combined sensitivity view was not executed.

## 6. Knowledge transfer ([R] §10)

Evidence status: **A** empirically supported by R1; **B** implemented and functionally verified, not scientifically evaluated; **C** reasonable research hypothesis; **D** unsupported by current evidence.

| Area | Recommendation | Status |
|---|---|---|
| Financial sentiment analysis | Prefer a pretrained financial transformer over lexicon or TF-IDF models for the linguistic tone of financial headlines | A (benchmark domain only) |
| Financial sentiment analysis | Build a human-labelled, licensed BTC headline set before claiming accuracy on cryptocurrency news | A for the evidence gap / C for the expected benefit |
| Rule-based NLP | Treat the rule engine as high-precision, low-recall; do not use its neutral as "no information" | A |
| Method disagreement | Report disagreement explicitly; its value as a calibrated uncertainty indicator has not been established | B / C |
| Ensembles and weighting | No weighting or voting scheme is justified yet | D |
| News as a market signal | Do not present news sentiment as an independent direction indicator | A for the R1 observation / C for value under other designs |
| Data quality and timing | Acquire publisher publication timestamps and multi-source first-availability times | A (gap demonstrated) / C (expected improvement) |
| Deterministic orchestration | Keep integration deterministic, explainable and auditable; LLM output as a finding without decision authority | B |
| Explainability and provenance | Keep exact provenance, frozen records and independent recomputation for every reported number | A for reproducibility |
| Multi-agent integration value | Test whether integrated assessments outperform single-source assessments | C (core thesis question) |
| Trading use | Any trading use of sentiment or integrated directions | D |

**Primary direction for Release 2 and the Master's thesis** (owner decision Q-7, D-182): evaluation of the incremental analytical value of an auditable, regime-aware multi-agent intelligence architecture for cryptocurrency markets.
