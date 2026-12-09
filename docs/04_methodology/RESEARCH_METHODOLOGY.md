# Research methodology

Sources: [P] (protocol v1.2-rc5, the binding methodological text); [R] §3.1, §4.1, §5–§6; [T]; [T-A1]; [T-A2]; [X]; [X-L]; [DL] D-058, D-061, D-110, D-127 – D-129. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md). Section references "§n" without a key refer to the protocol.

[![Research framework of FAIRLab R1.](../assets/figures/fig_research_framework.svg)](../assets/figures/fig_research_framework.svg)

[Open full size (SVG)](../assets/figures/fig_research_framework.svg)

*Research framework of FAIRLab R1. Source: protocol v1.2-rc5.*

## 1. Process model: CRISP-DM mapping

The project follows the six phases of CRISP-DM (Shearer, 2000) iteratively, from the research questions to the deployment of FAIRLab Release 1 and the report.

| CRISP-DM phase | Project activities | Principal outputs | Source |
|---|---|---|---|
| Business understanding | IU task analysis; problem framing; research questions RQ1–RQ4; separation of four constructs; claim boundaries; stakeholder and requirements analysis | Protocol §0–§2; requirements (`../02_requirements/`) | [P] §1–§2 |
| Data understanding | Selection and licence verification of datasets; label-compatibility analysis (FPB vs SEntFiN); GDELT coverage classification; truncation check of input lengths | Dataset register with pins and licences; coverage classes | [P] §3–§5; D-061 |
| Data preparation | SEntFiN parsing and eligibility (E1/E2); benchmark de-duplication; FPB-overlap removal; FPB preparation and cross-validation groups; frozen BTC event dataset; market-data alignment | Frozen populations with id hashes | [P] §5 |
| Modelling | Method A reused unchanged; Method B trained by grouped cross-validation and frozen; Method C applied as pretrained | Frozen Method B artefact; pinned Method C | [P] §3, §6 |
| Evaluation | Experiment A (classification benchmark, RQ1); Experiment B (market reaction, RQ2–RQ4); supplementary EXT-01 and EXT-02; independent verification within the project | Official record; results tables; verification reports | [P] §7–§8, §10–§11 |
| Deployment | FAIRLab DEV and Academic PROD, both running Release 1.0 (`2abed49`) from one common source; academic documentation and report | Release 1.0 deployment and qualification records; this repository | D-132; [H]; [V&V §8](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance) |

**Iterations.** The scope was revised several times before the protocol was fixed (D-044 → D-048 → D-060/D-062), and the protocol passed through draft.1 and rc1 – rc5. The chronology and its consequences (not blind, not pre-registered) are documented in [`RESEARCH_OBJECTIVES_AND_QUESTIONS.md`](../01_research/RESEARCH_OBJECTIVES_AND_QUESTIONS.md) §6.

## 2. Datasets, provenance and licences

| Dataset | Pinned source | Licence (verified from the distribution) | Use | Source |
|---|---|---|---|---|
| Financial PhraseBank v1.0 (Malo et al., 2014) | Hugging Face `takala/financial_phrasebank`, commit `8d3fe0c3…`, file `FinancialPhraseBank-v1.0.zip` | CC BY-NC-SA 3.0 Unported | Training of Method B only | [P] §4 |
| SEntFiN 1.0 (Sinha et al., 2022) | GitHub `pyRis/SEntFiN`, commit `eba43610…`, `SEntFiN.csv` | MIT (repository); headline texts © the publishers | Independent benchmark (Experiment A) | [P] §4 |
| FinBERT (Araci, 2019) | `ProsusAI/finbert`, revision `0bc2ac10…` | CC BY-NC-SA 4.0 (model card) | Method C | [P] §4 |
| FAIRLab-T2-GDELT-BTC v1.0 | Frozen research package; archive and content fingerprint recorded | GDELT metadata; headlines © the publishers | Experiment B | [P] §4; D-061 |
| BTC/USDT one-minute bars | Binance public data via the reused candle store | CC BY-NC-SA 4.0 (Binance public data, as recorded) | Experiment B measures | [P] §4 |
| Crypto Fear & Greed Index (alternative.me) | Daily values | Attribution required | Context variable (previous day) | [P] §8; [T-A2] Table 20 |
| FOMC and BLS release schedules | Official calendars | Public schedule facts | `MACRO_RELEASE` flag | [R] §4.1 |

Hashes are listed in [`REPRODUCIBILITY_AND_TRACEABILITY.md`](../08_reproducibility/REPRODUCIBILITY_AND_TRACEABILITY.md).

**Licence conditions and owner policy are distinct** [P §4]. CC BY-NC-SA permits non-commercial copying, redistribution and adaptation with attribution under the same licence; MIT permits use and redistribution with the notice. Copyright in the SEntFiN and GDELT-linked headline texts rests with the publishers. The owner's policy is stricter: no dataset text, model weight or derived model artefact is redistributed. All Task 2 uses are non-commercial academic research.

**BTC event dataset.** The frozen dataset was built from GDELT DOC 2.0 metadata for the acquisition range 2026-09-28 to 2026-11-28 (UTC). GDELT day coverage over the 61 days: 24 COVERED, 13 LOW_COVERAGE, 21 EMPTY_RESPONSE, 3 MISSING. Records: 1,457 collected; 1,432 record times; **274 eligible events with 222 distinct first-observation times** (D-061; [T-A2] Table 21b). Bitcoin relevance was fixed in the frozen dataset and was not re-decided in rc5 [R §4.1].

## 3. Data preparation

### 3.1 Label compatibility [§5.1]
FPB annotators labelled sentences "from the view point of an investor" as positive, negative or neutral; SEntFiN labels the sentiment towards each annotated entity from an investor perspective with the same three labels. Harmonisation is the identity mapping onto {positive, neutral, negative}. Residual differences are disclosed: sentence-level vs entity-level labels; a shared author (Malo); Indian equity headlines of 2011–2015 vs Finnish company news.

### 3.2 SEntFiN parsing, eligibility and de-duplication (E1/E2) [§5.2]
- **Unit:** the headline. Input text: the title with whitespace collapsed.
- **E1 (primary):** headlines with exactly one annotated entity; the entity's label is the headline label.
- **E2 (sensitivity):** headlines with at least two entities and a unanimous label.
- **Excluded:** 1,233 multi-entity headlines with conflicting labels.
- **De-duplication** over the union of E1 and E2 candidates: normalised-title token Jaccard similarity ≥ 0.8 (exact duplicates included), transitive groups, the first item kept; groups with conflicting labels removed entirely.
- **Overlap with training data:** any benchmark headline with Jaccard ≥ 0.8 to a prepared FPB sentence is removed (0 found).

| Set | Candidates | Removed (duplicates and conflicting groups) | FPB overlap removed | Final | Labels (pos / neu / neg) |
|---|---|---|---|---|---|
| E1 | 7,906 | 111 | 0 | **7,795** | 2,821 / 2,625 / 2,349 |
| E2 | 1,614 | 26 | 0 | **1,588** | 518 / 738 / 332 |

Over both sets, 114 duplicate items and 23 items of conflicting groups were removed [§5.2].

### 3.3 FPB preparation (Method B only) [§5.3]
Source file `Sentences_50Agree.txt` (4,846 lines). Six exact duplicate lines removed (one copy kept); two texts with conflicting labels removed (four lines). **Result: 4,836 sentences** (positive 1,361, neutral 2,871, negative 604). Near-duplicate groups (Jaccard ≥ 0.8, transitive) form the cross-validation groups: 4,765 groups, 129 sentences in multi-member groups; group labels are integers numbered by first occurrence.

### 3.4 Contamination [§5.4]
Benchmark vs FPB overlap: 0 at the threshold. FinBERT's further pretraining on Reuters TRC2-financial cannot be checked for overlap with SEntFiN (TRC2 is not public); it is implausible but not excluded. BERT's general pretraining corpora are disclosed as a generic limitation.

## 4. Methods A, B and C

| | A: rule-based NLP | B: TF-IDF + logistic regression | C: FinBERT |
|---|---|---|---|
| Identity | `rule-news-sentiment/1.2` | `tfidf-lr/1.0` + artefact sha256 | `ProsusAI/finbert` at revision `0bc2ac10…` |
| Paradigm | Lexicon and hand-written rules (the method family discussed by Loughran & McDonald, 2011; no claim that Method A implements that lexicon) | Bag-of-n-grams vector space with a linear probabilistic classifier | Transfer learning with a pretrained transformer (BERT-base architecture: 12 layers, hidden size 768, 12 heads, vocabulary 30,522) fine-tuned by its authors for three-class financial sentiment |
| What FAIRLab did | **Reused unchanged** (author's prior work); headline only, source reliability 0.5 | **Trained by FAIRLab** on the prepared FPB sentences | **Applied as pretrained**; not fine-tuned by FAIRLab; inference only |
| Configuration | As implemented | TF-IDF: lowercase, Unicode accent stripping, 1–2-grams, sublinear tf, l2 norm, no stop-word list, no feature cap; grid `min_df` ∈ {1, 2, 3}. LR: `C` ∈ {0.01, 0.1, 1, 10, 100}, balanced class weights, lbfgs, max_iter 2000, random_state 42 | `max_length` 64 with truncation (no evaluated text is truncated: maximum token lengths E1 38, E2 37, BTC 46); CPU float32; deterministic algorithms; seed 42 |
| Label | Tone class: negative < −0.1 ≤ neutral ≤ 0.1 < positive | argmax of the predicted probabilities | argmax of softmax; label by name from `id2label` |
| Separate output | Expected Market Impact (EMI) class, reported as a separate dimension | — | — |

Sources: [P] §3; [R] §3.1. Scores are method-specific and uncalibrated; they are never compared, averaged or interpreted as a probability of being correct across methods [P §3].

**Method B training procedure** [§6]:
1. `StratifiedGroupKFold(n_splits=5, shuffle=True, random_state=42)` on the 4,836 sentences with the near-duplicate groups (fold sizes 968 / 967 / 967 / 967 / 967; no group split across folds).
2. Grid search over `min_df` × `C` scored by macro-F1; TF-IDF fitted inside each training fold.
3. Nested cross-validation (outer `random_state=43`) as an in-domain FPB diagnostic only; never compared with C.
4. Final model refitted on all 4,836 sentences, persisted with its sha256 and frozen; never retrained on news, benchmark or BTC data.
5. Selected configuration: `min_df` 1, `C` 10; nested-CV mean macro-F1 on FPB 0.736 (in-domain diagnostic only) [T-A1].

**Prediction.** A, B and C each predict E1, E2 and the 274 BTC headlines once per run; every prediction stores the input's text hash; failed items are recorded and never imputed; no threshold, prior or calibration is tuned on benchmark labels [§3, §6]. In the official run all three methods produced a prediction for every item (9,383 benchmark items and 274 BTC headlines) [T-A1].

## 5. Evaluation metrics (Experiment A, RQ1)

Per method on E1 (E2 as sensitivity analysis) [§7]: accuracy; balanced accuracy (mean per-class recall); macro-F1 (unweighted mean of per-class F1); weighted-F1; per-class precision, recall, F1 and support (F1 = 0 when precision + recall = 0); 3 × 3 confusion matrices against the human labels; predicted class distribution. A majority-class classifier is reported as a reference (not tested).

## 6. Statistical procedures

| Procedure | Specification | Source |
|---|---|---|
| Bootstrap confidence intervals | 95 % percentile bootstrap, B = 1,000, seed 42, using the project's statistics functions unmodified; items are per-headline tuples (gold, A, B, C) so that all statistics are computed on identical, paired resamples | [P] §7 |
| CI scope | CIs for accuracy and macro-F1 per method and for the paired A–B, A–C, B–C differences; balanced accuracy, weighted-F1, per-class metrics and the majority baseline are point estimates; Experiment B medians and shares have exploratory CIs | [P] §7 |
| Significance tests | Exact McNemar test on per-headline correctness for the three pairs: two-sided p = min(1, 2·P[X ≤ min(b, c)]), X ~ Bin(b + c, ½); Holm adjustment over the three pairs. These are the only significance tests in Task 2 | [P] §7 |
| Significance level | **No α is fixed.** Holm-adjusted p-values, effect sizes and CIs are reported without a significance threshold | [P] §7; D-182 (Q-1) |
| Agreement | Pairwise Cohen's κ, Fleiss' κ, confusion matrices between methods | [P] §7 |
| Dependence (Experiment A) | Resampling unit is the de-duplicated headline; residual clustering (same company or event below the near-duplicate threshold) may make item-level CIs and McNemar somewhat narrow; no clustered resampling | [P] §7 |
| Precision orientation | Approximate half-width of a 95 % CI for one accuracy at p = 0.5, n = 7,795: about ±1.1 pp (normal approximation, orientation only); no minimum detectable paired difference is claimed; the discordant counts b and c are reported | [P] §7 |

## 7. Experiment B design (RQ2–RQ4, descriptive)

### 7.1 Events and time
- **Events:** the identical 274 frozen events for all methods (222 distinct first-observation times), the same headlines, event times, market data and windows [§8.1].
- **Event time `t0`:** the **first observation by GDELT** on the 15-minute grid, a retrospective reconstruction, **not the publication time** [§9; R §4.1].
- **Windows:** w ∈ {5, 15, 30, 60, 240} minutes; window = one-minute bars with open time in [t0, t0 + w); pre-window = [t0 − w, t0) [§8.1]. All 274 events have complete windows [R §4.1].
- **Resolution:** the 5- and 15-minute windows are labelled "at or below the 15-minute timestamp resolution" [§8.6].

[![Event windows around t0; not to scale.](../assets/figures/fig_event_window.svg)](../assets/figures/fig_event_window.svg)

[Open full size (SVG)](../assets/figures/fig_event_window.svg)

*Event windows around t0; not to scale. Source: study protocol.*

### 7.2 Measures (identical for all methods, computed once) [§8.1, §8.3; R §4.1]
- `ret_w` = close / open − 1 over the window (simple return, not an abnormal return);
- `vol_ratio_w` = window volume / pre-window volume;
- `rv_ratio_w` = per-minute log-return volatility in the window / in the pre-window.

### 7.3 Coverage-aware pseudo-event baseline [§8.1; T-A2 Table 15]
- **Candidates:** 15-minute grid times τ in the acquisition range R = [2026-09-28T00:00Z, 2026-11-28T00:00Z) with verified GDELT coverage and no collected record within the closed exclusion interval [τ − w, τ + w]. Candidate counts: **1,694 / 1,165 / 945 / 747 / 294** for w = 5 / 15 / 30 / 60 / 240.
- **Selected sample:** from the candidate pool, a **sample of 274 pseudo-events per window** is drawn with the fixed seed 42 + w, where w is the window length in minutes (no shortfall). **All baseline statistics refer to the selected 274-event sample, not to the candidate pool.**
- **Interpretation:** the baseline represents times "without observed eligible news", not "without news".

### 7.4 Base rates [§8.2; T Table 10]
p_up(w) and p_down(w) = 1 − p_up(w), computed over all 15-minute grid times in R with a complete window and `ret_w` ≠ 0 (5,837 / 5,853 / 5,853 / 5,854 / 5,855 grid times). Positive classes are compared with p_up, negative classes with p_down, and the pooled share with the class-weighted mixture; flat returns, neutral, mixed and unclassified items are excluded and counted.

### 7.5 Direction agreement [§8.2–§8.4]
The share of polar events whose subsequent return sign matches the class (positive → up, negative → down), per class and pooled, with exploratory bootstrap CIs, compared with the base rates. Neutral items are excluded. Direction agreement is an association, not prediction accuracy. Sample sizes reported with every table: directional class counts, pooled directional observations, neutral counts, distinct `t0`. No method, class or window is dropped or merged because of small counts.

### 7.6 Flags and indicators [§8.5–§8.7; R §4.1]

| Flag or indicator | Meaning |
|---|---|
| `CO_TIMED` | Events sharing the same first-observation time (identical market outcomes) |
| `OVERLAP_W` | Events closer than w (shared bars) |
| `PRE_EVENT_NEWS` | Other collected news in the pre-window |
| `MACRO_RELEASE` | Scheduled FOMC, CPI, Employment or PPI release within ±60 minutes |
| `COVERAGE_GAP` | Event whose closed interval [t0 − w, t0 + w] is affected by incomplete GDELT day coverage (same interval and day-touch convention as the baseline, [P] §8.1) |
| `PRICE_REPORT` | Headline that both uses a price-movement verb (rise, fall, drop, jump, surge, slide, climb, tumble, gain, plunge, slip and their inflected forms) **and** states a figure (a percentage, a currency symbol followed by a digit, or an amount in USD, USDT or dollars); case-insensitive; the pattern list of the protocol as implemented (OD-14) |

Further pre-declared RQ4 indicators: Method A tone vs EMI cross-tabulation; method disagreement rate; flag shares per method class; share of events on the 15-minute grid [§8.5]. Some of these were not persisted as values and are therefore not reported (see [`EXP-02_RESULTS.md`](../05_results/EXP-02_RESULTS.md), "Not persisted").

### 7.7 Sensitivity views [§8.6]
The protocol specifies results **without the v1.1 flagged set ∪ `COVERAGE_GAP` ∪ `PRICE_REPORT`** (one combined view). This combined view was **not implemented or executed**; two separate views were computed instead (without `PRICE_REPORT`, per method, class and window; and without flagged items, for all events only). This is a protocol deviation (omission), documented in [`SCIENTIFIC_LIMITATIONS.md`](../07_limitations/SCIENTIFIC_LIMITATIONS.md) §2 [R §4.5].

### 7.8 Dependence [§8.7]
The 274 events share 222 distinct first-observation times; co-timed events have identical outcomes; for longer windows a large part of the sample overlaps. The percentile bootstrap resamples items as if independent, so the CIs are likely **too narrow (anti-conservative)**. No clustered or block resampling is implemented. Mitigations: flags and counts, the distinct-`t0` count with every n, the sensitivity views. Experiment B CIs are descriptive and exploratory; no inference rests on them. The run manifest records 65 reported comparisons [T-A2 Table 21b].

### 7.9 Context variable
Fear & Greed class of the **calendar day before** the event's first-observation date (UTC), so that the class is known before the event; context only, not a sentiment-method class [T-A2 Table 20].

## 8. Supplementary analysis EXT-01: movement before and after the first observation

Defined after the protocol (D-110), authorised for execution on the frozen official population (D-127), executed on 2026-12-01 [X; R §5]:
- **Measure:** `pre_ret_w` over [t0 − w, t0), symmetric to `ret_w`; complete pre-windows required (none incomplete, none flat).
- **Base rates:** pre-window up/down shares over the 15-minute grid of the study period.
- **Baseline:** the official experiment's pseudo-event times, measured on the pre-window.
- **Per method × class × window:** median with bootstrap CI; **anticipation share** (share of directional events whose pre-event return already points in the class direction) against the pre-window base rate; pre/post sign contingency (pre-event sign vs the official post-event sign).
- **Sensitivity variants:** without `PRICE_REPORT`; without co-timed or overlapping events; without events with other news in the pre-window.
- **Not defined:** a pre-event volume or volatility measure (a property of the approved design; the official volume and volatility ratios already use the pre-window as denominator) [X-L §1].

## 9. Supplementary analysis EXT-02: historical technical context

Defined after the protocol (D-110), authorised (D-128), executed in a pinned, previously qualified image (D-129) [X; R §6.1]:
- **Outcome-blind selection** (recorded on 2026-11-30 before any EXT-02 output): population = the 274 events; eligible = all five windows complete and none of `CO_TIMED`, `OVERLAP_W` (60 min), `PRE_EVENT_NEWS` (60 min), `MACRO_RELEASE`, `COVERAGE_GAP`, `PRICE_REPORT`; strata = Method A tone class; the **first two** eligible events per stratum in (t0, item id) order; never by return or agreement.
- **Technical state:** 1,000 closed candles per timeframe (daily, 4-hour, 1-hour) ending at or before t0, from separately acquired historical Binance candles; only bars whose close time is at or before t0; a mutation test (appending future bars does not change the snapshot) was part of acceptance.
- **Engines:** the unchanged prior-work technical-analysis engines, reused through an adapter.
- **Rule chain** (from the pinned implementation and the verified record; not modified or re-executed) [R §6.1]:
  1. *Per-timeframe technical direction*: bullish, bearish or neutral for each of daily, 4-hour and 1-hour (the "ladder").
  2. *Multi-timeframe alignment*: conflicting if at least one timeframe is bullish and at least one bearish; bullish- or bearish-aligned if all agree; partially aligned if some are directional and the rest neutral; otherwise neutral.
  3. *Integrated market state*: combines the 1-hour analysis-timeframe direction with the alignment (ALIGNED_BULLISH / ALIGNED_BEARISH, MIXED_CONFLICTING, PARTIALLY_ALIGNED_<direction>, NEUTRAL or INSUFFICIENT_DATA). It is a multi-timeframe state anchored on the 1-hour analysis timeframe, **not** the 1-hour direction alone.
  4. *Pre-declared rule*: market-state direction (aligned or partially aligned bullish → up; bearish → down; MIXED_CONFLICTING and NEUTRAL → none) vs class direction (positive → up, negative → down, neutral → none): **confirms** if equal, **contradicts** if opposite, **neutral** if either side has no direction, insufficient if data are insufficient.
- **Persistence:** the record stores the specified projection (market state, trend, momentum, volatility regime, nearest support and resistance, ladder); individual indicator values were computed and verified but are not stored and not reported [X-L §2].

## 10. Temporal leakage prevention [§9]

| Safeguard | Content | Limit |
|---|---|---|
| Training data predate the BTC window | FPB (2014), SEntFiN headlines (2011–2015) and FinBERT's pretraining and fine-tuning (2019) predate 2026-09-28 … 2026-11-28; Method A's scoring code is byte-identical to a prior-work version whose earliest verified existence (2026-09-27T18:50:45Z, Git commit metadata) precedes the window | Excludes outcome knowledge in training data, not general financial-language priors |
| Method B selection | Benchmark and BTC texts excluded from training, grid search and nested CV (hash intersection, FPB-overlap removal) | — |
| Inference | All methods process benchmark and BTC texts at inference only, once per run | — |
| Order of operations | BTC classes computed and hashed before the join with market measures; no class depends on a market measure | — |
| Run-time stability | Official configuration locked; no parameter change after the start | — |
| Non-technical limits | Exploratory runs were observed before approval (the safeguard is the documented chronology and rule, not blindness); first observation is not publication; news can follow price moves (`PRICE_REPORT`) | Disclosed |

## 11. Reproducibility levels [§10]

| Level | What is compared | Requirement |
|---|---|---|
| (a) Same-platform deterministic reproduction | A re-execution by FAIRLab with the same image and inputs | A and B predictions identical; B artefact byte-identical; C labels identical, probabilities within 1e-5 |
| (b) Exact metric agreement | Official metrics vs an independent recomputation from FAIRLab's persisted predictions | Exact (all metrics, CIs, McNemar/Holm, κ, Experiment B tables) |
| (c) Cross-platform numerical equivalence | Independent reference models on another platform (arm64) vs FAIRLab's predictions (x86-64) | B labels identical, probabilities within 1e-6; C labels identical except counted near-ties (top-two gap < 1e-3), probabilities within 1e-4 |

Observed values and the documented qualification of level (a) are given in [`REPRODUCIBILITY_AND_TRACEABILITY.md`](../08_reproducibility/REPRODUCIBILITY_AND_TRACEABILITY.md).
