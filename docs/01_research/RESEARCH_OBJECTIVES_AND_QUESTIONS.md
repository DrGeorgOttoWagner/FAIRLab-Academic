# Research objectives and research questions

Sources: [P] §0–§2, §13; [R] §2; [DL] D-044, D-048, D-060, D-062, D-080, D-110, D-127, D-128, D-182. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md).

## 1. Problem statement

Financial news is unstructured text whose sentiment is routinely used as an input to market analysis. The project addresses two separate gaps [R §2.1]:

1. **Classification quality.** How well do sentiment methods of different complexity classify financial sentiment when compared with independent human judgement?
2. **Market relevance.** Are the classes these methods assign to Bitcoin news associated with what the BTC/USDT market did afterwards, and what prevents linguistic sentiment from being read as a market signal?

The protocol keeps four constructs apart [P §2]:

| Construct | Definition | Where it is measured |
|---|---|---|
| Sentiment classification accuracy | Agreement of each method with independent human labels | RQ1 only |
| Direction agreement | A method's sentiment class against the sign of the subsequent return | RQ2, RQ3 (association, not accuracy) |
| Expected Market Impact (EMI) | A separate market-impact judgement produced only by Method A's rule engine | Reported as a separate dimension; none is derived for Methods B or C |
| Observed market reaction | The return, direction, volume and volatility measures under the approved measurement conventions, identical for all methods | RQ2, RQ3 |

Positive linguistic sentiment is not equated with a bullish market impact. Historical classifications are retrospective and are never treated as predictions made at the event time [P §2].

## 2. Objectives

| Objective | Source |
|---|---|
| Build a basic application that applies several AI technologies to unstructured data (a working prototype and a CRISP-DM workflow description); describe the AI techniques, resources and implementation steps; describe customers, market potential, competitors and a scaling strategy; discuss implementation challenges, AI adoption and ethics | IU Task 2 [R §2.2] |
| Conduct a controlled comparison of three sentiment classification methods on an independent human-labelled benchmark | [P §0, §1] |
| Conduct a descriptive analysis of BTC/USDT market reaction by method, with claim boundaries fixed before the official run | [P §0, §1] |
| Provide a functional, reproducible research platform with provenance, rights governance and exact independent recomputation of every reported value | [R §2.7] |

## 3. Research questions (verbatim from protocol v1.2-rc5 §1)

| RQ | Question | Experiment | Evidence type |
|---|---|---|---|
| **RQ1** | How accurately do a deterministic rule-based method (A), a classical ML method (B, TF-IDF + logistic regression) and a pretrained deep-learning method (C, FinBERT) classify the sentiment of financial news headlines? | A (§5–§7) | Accuracy against **independent human labels** |
| **RQ2** | Is financial news sentiment associated with subsequent BTC/USDT market movements (return, direction, volume, per-minute log-return volatility)? | B (§8) | Descriptive association against a coverage-aware baseline. **Not causal.** |
| **RQ3** | Do the methods differ in the informational value of their classes for the observed BTC reactions? | B (§8.4) | Descriptive differences between methods in class-conditional reactions and direction agreement relative to base rates, with exploratory CIs. **No predictive-superiority claim.** |
| **RQ4** | What limitations arise when translating linguistic sentiment into financial market signals? | §8.5 (structured analysis) | Pre-declared descriptive indicators + documented limitations |

In this repository, Experiment A is also referred to as **EXP-01** (comparative NLP/ML/DL evaluation) and Experiment B as **EXP-02** (news market reaction) [R §2.6].

## 4. Hypotheses

- **RQ1:** H0-1, H0-2 and H0-3 state equal paired accuracy for the pairs A–B, A–C and B–C on the primary benchmark population E1 (two-sided exact McNemar tests with Holm adjustment over the three pairs). **No ranking was pre-specified** [P §1].
- **RQ2–RQ4:** **no hypothesis tests**. Experiment B is descriptive by design [P §1].
- **Significance level.** The protocol fixes no α. P-values (Holm-adjusted), effect sizes and confidence intervals are therefore reported without a significance threshold, and the word "significant" is not used (owner decision Q-1, D-182; [S10] reporting note 1).

## 5. Claim boundaries

| Boundary | Content [P §1; R §2.4] |
|---|---|
| Classification performance | RQ1 is the only question about classification performance: agreement with independent human labels, within the benchmark's domain (Indian business headlines, 2011–2015). |
| Observational association | RQ2 and RQ3 concern observational associations between classes and subsequent market movements, against a coverage-aware baseline. |
| No predictive claim | No question supports a predictive claim (forecasting returns, trading value, superiority of a method for prediction). |
| No causal claim | No question supports a causal claim (news moving prices). |
| Separation of constructs | Classification accuracy (RQ1) is never used as evidence of market informational value (RQ3), or the reverse. |
| Supplementary analyses | EXT-01 and EXT-02 were specified after the official protocol (D-110) and are reported separately as supplementary, descriptive, hypothesis-generating research [R §2.4]. |
| Software contributions | The platform, its agents, the Central AI Orchestrator and the optional LLM-based assessments are functionally verified engineering contributions; their incremental analytical effectiveness was not scientifically evaluated [R §1 D; D-182]. |

## 6. Chronology and pre-specification status

The research scope evolved before the protocol was fixed. The relevant decisions are recorded in the decision log:

| Date (2026) | Decision | Content |
|---|---|---|
| 28 Nov | D-044, D-048 | An earlier design based on AI-generated pseudo-labels was replaced by a reduced scope (historical market reaction with the rule engine only); the model comparison was initially deferred |
| 29 Nov | D-060, D-062 | Three-method comparison (Option 3: rule engine, TF-IDF + logistic regression, FinBERT) selected, with accuracy measured against independent human labels (SEntFiN) and official results to be produced by the FAIRLab platform |
| 29 Nov | D-080 | Protocol v1.2-rc5 approved and bound by its sha256 |
| 30 Nov | D-117, D-118 | Official experiment created, completed and independently verified within the project |
| 30 Nov – 1 Dec | D-110, D-127, D-128 | Supplementary analyses EXT-01 and EXT-02 approved and executed after the official experiment |
| 2 Dec | D-182 | Owner disposition of the consolidated scientific results review; review v1.1 is the binding interpretation |

The protocol discloses the following sequence on 2026-11-29 (UTC) [P §0.4]:

| Time | Event |
|---|---|
| 02:52 | Protocol draft 1.2-draft.1 handed over for implementation |
| 03:06 | Protocol 1.2-rc1 completed (not handed over; pending owner approval) |
| 04:31–07:16 | **Exploratory** runs of Methods A, B and C on the SEntFiN populations E1/E2 and the 274 BTC headlines, and per-method market reaction, executed in the development environment, as permitted at that time (only an official run was forbidden) |
| before ≈ 09:00 | The owner had seen exploratory results |
| from ≈ 09:00 | The independent verification process saw exploratory results for the first time |

**Consequences** [P §0.5–§0.8, §13]:

- **Not blind.** The protocol is no longer blind to the data: the benchmark and the BTC headlines had been processed by all three methods in exploratory runs, and their results had been observed before the final protocol approval.
- **Not pre-registered.** The protocol was not formally pre-registered; no registration with an external registry exists.
- **Pre-specification claim.** Every methodological choice (RQ1–RQ4 and constructs; methods A/B/C and their configuration; the Method B grid, cross-validation and nested cross-validation; datasets, pins and licences; E1/E2 eligibility and the de-duplication threshold; FPB preparation; metrics, bootstrap, exact McNemar with Holm adjustment, κ; the market-reaction baseline, measures and base rates; the `PRICE_REPORT` indicator; flags and sensitivity views; reporting rules) was fixed in draft.1 or rc1 **before any result existed**.
- **Specification alignments after exploration.** rc2 adopted the handed-over and implemented text where rc1 diverged (de-duplication scope, CV group labels, closed exclusion interval, base-rate grid, `PRICE_REPORT` pattern), added a verification tolerance for Method B and the majority-class baseline as a reported reference; rc3–rc5 changed wording and documentation only. This rule was set before the effect of the alternatives on any result was examined, and that effect was not computed. **None of these changes altered a hypothesis, metric, test, threshold, eligibility rule, model or grid in response to a result** [P §0.7, §16–§19].
- **Nature of the official experiment.** It is a **controlled execution of the approved and frozen protocol** on the frozen data by the validated build; it is **not** a blind evaluation on previously unseen data [P §0.8].
- **Reporting rule.** Development and exploratory runs are never reported as results [P §13].

## 7. Status of the research questions after R1

| RQ | Status [R §2.5] | Basis |
|---|---|---|
| RQ1 | Answered within the benchmark's domain. H0-1 … H0-3: all three Holm-adjusted p-values ≤ 3.3 × 10⁻¹² | EXP-01 |
| RQ2 | Partially answered (descriptively): this study did not establish a robust, consistent association of sentiment class with subsequent return direction or median return; volume and volatility ratios reported descriptively; no inference by design | EXP-02 |
| RQ3 | Partially answered (descriptively): the methods' class-conditional reactions and agreement shares differ, but not consistently across windows; no method shows a stable advantage | EXP-02 |
| RQ4 | Answered descriptively by the pre-declared indicators and the supplementary analyses EXT-01 and EXT-02 | EXP-02 §8.5, EXT-01, EXT-02 |

**Not answered within R1** [R §2.5]: whether sentiment has predictive value (not investigated by design); whether anticipation or information leakage exists (not identifiable with first-observation timestamps); whether technical context or multi-agent integration adds analytical value (not investigated); how the methods perform on human-labelled cryptocurrency headlines (no such benchmark used); whether LLM-based assessment improves anything (not investigated; LLM-based classification explicitly excluded, D-059).

**Direction for Release 2 (Master's thesis)** (owner decision Q-7, D-182): evaluation of the incremental analytical value of an auditable, regime-aware multi-agent intelligence architecture for cryptocurrency markets, with the prerequisites of higher-quality information-availability timestamps, human-labelled BTC headline benchmarks, controlled ablation studies, out-of-sample evaluation across market regimes and a separate assessment of LLM analytical value [R §10]. The R1 scope is not expanded.
