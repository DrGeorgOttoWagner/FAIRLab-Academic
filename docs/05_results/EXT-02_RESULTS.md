# EXT-02: historical technical context of six outcome-blind cases (supplementary)

Sources: [X] (supplementary tables; verified record); [R] §6 (binding rule chain and interpretation); [X-L] §2; [DL] D-110, D-128, D-129. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md).

| Item | Value |
|---|---|
| Status | **Supplementary, illustrative case studies outside the official experiment.** Specified after the official protocol (D-110); authorised for execution (D-128) in a pinned, previously qualified image (D-129); six cases illustrate and do not generalise |
| Publication | Executed and independently verified. Supplementary research, documented here in FAIRLab-Academic; the detailed results are **not published in the Academic Evaluator application**, where the Owner retains authorised access (publication policy OD-P5, 2026-12-08) |
| Record | EXT-02 record `f91590d0…` on the SCIENTIFIC run `c366c5de…` |
| Verification | The complete technical section was reproduced byte-equal with the original prior-work engines and with an independent re-implementation of the indicators (golden parity, 271 checks, 0 failures); case selection and rule were recomputed; a point-in-time mutation test confirmed that future bars do not change the snapshot [X-L §2; R §6.1] |
| Content restrictions | No headline or article content; per case only event id, event time and its type, method classes, technical context, rule outcome, observed reaction and data-quality limitations (D-129) |

## 1. Purpose

To illustrate whether the market's technical state at `t0` helps to read an apparent contradiction between news sentiment and market movement (D-110). The case studies are supplementary and descriptive [R §6.1].

## 2. Selection and method

- **Outcome-blind selection**, recorded on 2026-11-30 before any EXT-02 output: from the 274 events of the official SCIENTIFIC run, eligible events have all five windows complete and none of `CO_TIMED`, `OVERLAP_W` (60 min), `PRE_EVENT_NEWS` (60 min), `MACRO_RELEASE`, `COVERAGE_GAP`, `PRICE_REPORT`; strata are the Method A tone classes; the first two eligible events per stratum in (t0, item id) order are selected; never by return or agreement. The selected cases equal those expected in D-128.
- **Technical state** from 1,000 closed candles per timeframe (daily, 4-hour, 1-hour) ending at or before `t0` (status OK in all six cases), computed by the unchanged prior-work technical-analysis engines.

## 3. Rule chain (from the pinned implementation and the verified record; not modified or re-executed) [R §6.1]

1. **Per-timeframe technical direction.** Each timeframe of the ladder (daily, 4-hour, 1-hour) is assessed on closed candles as bullish, bearish or neutral.
2. **Multi-timeframe alignment.** *Conflicting* if at least one timeframe is bullish **and** at least one is bearish; *bullish-aligned* or *bearish-aligned* if all are bullish or all bearish; *partially aligned* if some are directional and the rest neutral; otherwise *neutral*.
3. **Integrated market state.** Combines the 1-hour analysis-timeframe direction with the alignment: ALIGNED_BULLISH / ALIGNED_BEARISH, MIXED_CONFLICTING, PARTIALLY_ALIGNED_<1-hour direction> (or the single present direction if the 1-hour is neutral), NEUTRAL, or INSUFFICIENT_DATA. It is a multi-timeframe state anchored on the 1-hour analysis timeframe, **not** the 1-hour direction alone.
4. **Pre-declared rule.** Market-state direction (aligned or partially aligned bullish → up, bearish → down; MIXED_CONFLICTING and NEUTRAL → none) vs class direction (positive → up, negative → down, neutral → none): **confirms** if equal, **contradicts** if opposite, **neutral** if either side has no direction, insufficient if data are insufficient.
5. **Reconciliation with the six cases.** T2-0067: ladder bullish · bullish · bullish → ALIGNED_BULLISH → *confirms* for A (positive), *neutral* for B and C (neutral class). The other five ladders each contain both a bullish and a bearish timeframe → MIXED_CONFLICTING → no market-state direction → *neutral* for every method, **even where the 1-hour direction matches the class** (for example T2-0027: A and C negative, 1-hour and 4-hour bearish, daily bullish). A *contradicts* outcome would require an aligned or partially aligned state opposite to a polar class; none occurred among the six cases.

## Charts

<a id="figure-d-1"></a>

[![Figure D-1. Classes and technical direction for the six cases. Illustrative only.](../assets/figures/fig_ext02_context.svg)](../assets/figures/fig_ext02_context.svg)

[Open full size (SVG)](../assets/figures/fig_ext02_context.svg)

*Figure D-1. Classes and technical direction for the six cases. Illustrative only. Source: verified supplementary record.*

<a id="figure-d-2"></a>

[![Figure D-2. Returns before and after t0. Six cases support no general statement.](../assets/figures/fig_ext02_returns.svg)](../assets/figures/fig_ext02_returns.svg)

[Open full size (SVG)](../assets/figures/fig_ext02_returns.svg)

*Figure D-2. Returns before and after t0. Six cases support no general statement. Source: verified supplementary record.*

## 4. Tables

### Technical-context case studies: selection, technical state at t0 and observed reaction

| Event | t0 (UTC; first observation) | Classes A / B / C | Daily · 4-hour · 1-hour direction | 1-hour trend · momentum · volatility | Nearest support / resistance (distance) | Rule A / B / C |
|---|---|---|---|---|---|---|
| T2-0067 | 2026-10-02 08:45 | positive / neutral / neutral | bullish · bullish · bullish | uptrend · bullish · normal | −1.04 % / none | confirms / neutral / neutral |
| T2-0081 | 2026-10-16 00:15 | positive / neutral / positive | bearish · bearish · bullish | sideways · bullish · high | none / +0.75 % | neutral / neutral / neutral |
| T2-0027 | 2026-09-29 04:30 | negative / neutral / negative | bullish · bearish · bearish | downtrend · bearish · normal | −0.52 % / +0.88 % | neutral / neutral / neutral |
| T2-0128 | 2026-10-18 09:15 | negative / positive / neutral | bearish · neutral · bullish | sideways · bullish · low | none / +1.29 % | neutral / neutral / neutral |
| T2-0011 | 2026-09-28 13:45 | neutral / negative / neutral | bullish · neutral · bearish | downtrend · bearish · normal | −2.53 % / +0.26 % | neutral / neutral / neutral |
| T2-0038 | 2026-09-30 08:00 | neutral / positive / neutral | bullish · neutral · bearish | downtrend · bearish · normal | −0.50 % / +0.59 % | neutral / neutral / neutral |

*Note.* Selection (fixed before execution, outcome-blind): per Method A class, the first two events in time order with all five windows complete and without co-timed, macro-release, coverage-gap or price-report flags, or overlapping and pre-event news at 60 min. Event category: not recorded in the frozen dataset; no case is a scheduled macro release. Technical state from 1,000 closed candles per timeframe ending at or before t0 (status OK in every case). Rule: confirms if the market-state direction equals the class direction, contradicts if opposite, otherwise neutral.

### Technical-context case studies: returns before and after the first observation (bp) and data-quality flags

| Event | 5 min pre / post | 15 min pre / post | 30 min pre / post | 60 min pre / post | 240 min pre / post | Flags (windows) |
|---|---|---|---|---|---|---|
| T2-0067 | −13.0 / −2.1 | −8.8 / −10.2 | +0.4 / −15.0 | +64.7 / +1.7 | −23.3 / +17.6 | other news in pre-window (240 min) |
| T2-0081 | +4.9 / +0.5 | +15.3 / +3.1 | +23.8 / +5.5 | +21.0 / +4.4 | +8.3 / −40.4 | overlapping events (240 min); other news in pre-window (240 min) |
| T2-0027 | −4.3 / −9.2 | +11.8 / −7.5 | +18.8 / −1.6 | +1.9 / +10.8 | −38.7 / +113.1 | other news in pre-window (240 min) |
| T2-0128 | −4.0 / −3.0 | +29.8 / +5.8 | +30.2 / +26.9 | +35.0 / +28.4 | +17.3 / −7.6 | overlapping events (240 min); other news in pre-window (240 min) |
| T2-0011 | +2.1 / −16.6 | +20.8 / −11.9 | +40.2 / −40.6 | +48.1 / −94.7 | +135.0 / +32.6 | overlapping events (240 min); other news in pre-window (240 min) |
| T2-0038 | −10.9 / +0.0 | −14.5 / −21.0 | −0.4 / −20.5 | +31.5 / −29.1 | +0.5 / +73.3 | overlapping events (240 min) |

*Note.* Pre: return over [t0 − w, t0); post: the official experiment's return over [t0, t0 + w). Flags at windows other than 60 min do not affect eligibility. Six cases illustrate the method; they are not a sample and support no general statement.

**Integrated market state per case** (terminology per [R] §6.2; an earlier summary labelled this column "1h market state", which refers to the integrated multi-timeframe state):

| Case | Daily · 4-hour · 1-hour | Integrated market state | Rule A / B / C | 60 min pre / post (bp) | 240 min pre / post (bp) |
|---|---|---|---|---|---|
| T2-0067 | bullish · bullish · bullish | aligned bullish | confirms / neutral / neutral | +64.7 / +1.7 | −23.3 / +17.6 |
| T2-0081 | bearish · bearish · bullish | conflicting | neutral (all) | +21.0 / +4.4 | +8.3 / −40.4 |
| T2-0027 | bullish · bearish · bearish | conflicting | neutral (all) | +1.9 / +10.8 | −38.7 / +113.1 |
| T2-0128 | bearish · neutral · bullish | conflicting | neutral (all) | +35.0 / +28.4 | +17.3 / −7.6 |
| T2-0011 | bullish · neutral · bearish | conflicting | neutral (all) | +48.1 / −94.7 | +135.0 / +32.6 |
| T2-0038 | bullish · neutral · bearish | conflicting | neutral (all) | +31.5 / −29.1 | +0.5 / +73.3 |

## 5. Cross-case interpretation ([R] §6.2–§6.3)

1. **Rule outcomes.** 1 *confirms* (A, T2-0067), 0 *contradicts*, 17 *neutral* of 18 method-case pairs. In five cases *neutral* results from the conflicting integrated market state, not from a neutral 1-hour direction. These counts describe six illustrative cases and are not frequencies that generalise.
2. **Timeframe disagreement.** Five of six cases show at least one opposite direction among daily, 4-hour and 1-hour; short- and long-horizon technical evidence frequently point in different directions in this period, and a single "market direction" is often undefined.
3. **Contexts.** Positive news in a bearish environment occurs (T2-0081: A and C positive; daily and 4-hour bearish); negative news in a bullish environment occurs (T2-0027: A and C negative, daily bullish; T2-0128: A negative, 1-hour bullish).
4. **Case notes.** T2-0067 is the only aligned context and agrees with A's positive class, but the 60 minutes before first observation already rose +64.7 bp and the 60 minutes after were flat (+1.7 bp). T2-0011 and T2-0038 (neutral by A, polar by B) show sizeable pre-event rises followed by declines, i.e. reversals that no class anticipates. T2-0027 (negative by A and C) rose afterwards at 240 minutes (+113.1 bp) in a conflicting context. Several events were preceded by sizeable price moves (+21 to +65 bp in the 60 minutes before first observation), which illustrates the "news follows price" reading of RQ4.
5. **Explanatory value.** Context *describes* contradictions (conflicting timeframes; pre-event moves); it does not explain them in a tested sense. Improved predictive accuracy was not demonstrated and not investigated. Combining technical analysis and sentiment is justified as a **design rationale** (both carry different information and often disagree), not as an empirically shown improvement.

## 6. Case-specific limitations

Every case carries a flag in its 240-minute window (overlapping events: T2-0081, T2-0128, T2-0011, T2-0038; other news in the 240-minute pre-window: all except T2-0038); the event category is not recorded in the frozen dataset; no case is a scheduled macro release. Individual indicator values and structure details were computed by the engines and verified, but are not part of the stored case record; they are not reported [R §6.2; X-L §2].

## 7. Design required to validate incremental value ([R] §6.3)

A pre-registered study over all eligible events (not six), comparing an outcome model with sentiment only, technical context only and both, on an out-of-sample period, with dependence-aware inference and transaction costs if economic value is claimed.
