# EXT-01: BTC/USDT movement before and after the first observation of news (supplementary)

Sources: [X] (supplementary tables of the report draft, read from the headline-free extract of the verified record; verified findings summary); [R] §5 (binding terminology and interval counts); [X-L] §1; [DL] D-110, D-127. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md).

| Item | Value |
|---|---|
| Status | **Supplementary, descriptive analysis outside the official experiment.** Specified after the official protocol (D-110); authorised for execution on the frozen official population (D-127); it changes no official result and answers no research question on its own; it supports RQ4 (timing, endogeneity) |
| Publication | Executed and independently verified. Supplementary research, documented here in FAIRLab-Academic; the detailed results are **not published in the Academic Evaluator application**, where the Owner retains authorised access (publication policy OD-P5, 2026-12-08) |
| Record | EXT-01 record `520b893c…` on the SCIENTIFIC run `c366c5de…`, classes of `EXP-20261130T192501Z-2403df` |
| Verification | Every value recomputed independently within the project from the one-minute bars (4,765 checks, 0 differences) [X-L §1; R §5] |
| Conventions | `t0` = first GDELT observation at 15-minute resolution, not publication; returns in basis points (bp); 95 % percentile bootstrap intervals (B = 1,000, seed 42) that treat events as independent and are therefore likely too narrow; no headline or article content reproduced |
| Not defined | A pre-event volume or volatility measure (design property, not an execution gap) [X-L §1] |

## 1. Purpose

EXP-02 measures only [t0, t0 + w). If the market had already moved in the class direction before `t0`, post-event agreement would partly reflect news following prices (RQ4, endogeneity). EXT-01 measures the symmetric pre-window [t0 − w, t0) [R §5].

## Charts

<a id="figure-c-1"></a>

[![Figure C-1. Median return before and after t0. Separate windows, not a path; the arrow marks −108.6 bp.](../assets/figures/fig_ext01_profile.svg)](../assets/figures/fig_ext01_profile.svg)

[Open full size (SVG)](../assets/figures/fig_ext01_profile.svg)

*Figure C-1. Median return before and after t0. Separate windows, not a path; the arrow marks −108.6 bp. Source: before t0: verified supplementary record; after t0: official Tables 9 and 11.*

## 2. Tables

### Median pre-event return over [t0 − w, t0) by method and class (bp; 95 % bootstrap CI; n)

| Method | Class | 5 min | 15 min | 30 min | 60 min | 240 min |
|---|---|---|---|---|---|---|
| A | positive | −1.9 [−4.2, +1.2] (47) | −5.2 [−9.6, +4.2] (47) | −8.8 [−15.7, −3.7] (47) | +1.9 [−7.7, +11.6] (47) | +0.2 [−19.0, +30.8] (47) |
| A | neutral | +0.5 [−0.2, +1.3] (191) | +2.0 [+0.1, +4.3] (191) | +2.9 [−0.6, +6.2] (191) | +0.0 [−6.2, +8.8] (191) | −5.3 [−12.8, +3.2] (191) |
| A | negative | −0.0 [−2.0, +2.1] (36) | +3.4 [−2.1, +7.0] (36) | +1.0 [−14.6, +16.8] (36) | −4.6 [−24.5, +9.0] (36) | −23.6 [−45.5, +5.5] (36) |
| B | positive | +1.4 [−1.8, +2.6] (34) | +2.3 [−1.4, +6.7] (34) | +1.8 [−3.4, +8.7] (34) | −3.5 [−18.7, +16.3] (34) | +1.5 [−21.1, +29.1] (34) |
| B | neutral | −0.0 [−0.5, +0.5] (231) | +1.6 [−0.1, +4.1] (231) | +0.7 [−2.8, +5.1] (231) | +0.1 [−5.4, +7.0] (231) | −7.0 [−13.8, +2.8] (231) |
| B | negative | +4.1 [−2.3, +9.0] (9) | −3.5 [−16.3, +15.8] (9) | +1.3 [−29.4, +10.6] (9) | −4.5 [−36.4, +24.6] (9) | −33.0 [−108.6, +60.9] (9) |
| C | positive | +0.5 [−1.2, +2.3] (52) | +2.2 [−1.5, +5.9] (52) | +1.0 [−8.2, +8.4] (52) | +2.6 [−10.0, +12.9] (52) | −1.1 [−17.4, +6.9] (52) |
| C | neutral | −0.3 [−1.8, +0.9] (148) | +1.1 [−1.0, +3.7] (148) | −0.1 [−3.6, +4.6] (148) | −2.5 [−9.6, +8.2] (148) | −7.1 [−14.0, +4.2] (148) |
| C | negative | +0.0 [−0.2, +1.7] (74) | +2.8 [−1.3, +5.7] (74) | +2.5 [−2.3, +8.8] (74) | +0.3 [−7.2, +9.0] (74) | −8.3 [−27.2, +3.6] (74) |
| Baseline | pseudo-events | +0.0 [−0.8, +1.1] (274) | −2.4 [−4.2, +0.8] (274) | −1.2 [−4.9, +1.1] (274) | −4.9 [−7.7, −0.7] (274) | −34.9 [−45.7, −26.2] (274) |

*Note.* Complete pre-windows for all 274 events in every window (no incomplete window, no flat pre-return). Baseline: the official experiment's pseudo-event times, measured on the pre-window.

### Share of directional events whose pre-event return moves in the class direction, against the pre-window base rate (95 % bootstrap CI; n)

| Method | Class | 5 min | 15 min | 30 min | 60 min | 240 min |
|---|---|---|---|---|---|---|
| A | positive (up / down) | 40 % [28 %, 55 %] (47) vs 48 % | 43 % [30 %, 57 %] (47) vs 48 % | 36 % [23 %, 49 %] (47) vs 50 % | 53 % [40 %, 66 %] (47) vs 48 % | 51 % [36 %, 66 %] (47) vs 47 % |
| A | negative (up / down) | 56 % [39 %, 72 %] (36) vs 52 % | 39 % [22 %, 56 %] (36) vs 52 % | 44 % [28 %, 61 %] (36) vs 50 % | 53 % [36 %, 69 %] (36) vs 52 % | 67 % [50 %, 81 %] (36) vs 53 % |
| B | positive (up / down) | 59 % [41 %, 74 %] (34) vs 48 % | 59 % [41 %, 76 %] (34) vs 48 % | 53 % [35 %, 71 %] (34) vs 50 % | 47 % [29 %, 65 %] (34) vs 48 % | 53 % [35 %, 71 %] (34) vs 47 % |
| B | negative (up / down) | 33 % [0 %, 67 %] (9) vs 52 % | 56 % [22 %, 89 %] (9) vs 52 % | 44 % [11 %, 78 %] (9) vs 50 % | 56 % [22 %, 89 %] (9) vs 52 % | 67 % [33 %, 89 %] (9) vs 53 % |
| C | positive (up / down) | 54 % [40 %, 67 %] (52) vs 48 % | 54 % [40 %, 67 %] (52) vs 48 % | 50 % [37 %, 63 %] (52) vs 50 % | 54 % [40 %, 65 %] (52) vs 48 % | 46 % [33 %, 60 %] (52) vs 47 % |
| C | negative (up / down) | 47 % [36 %, 58 %] (74) vs 52 % | 42 % [31 %, 53 %] (74) vs 52 % | 42 % [31 %, 53 %] (74) vs 50 % | 49 % [38 %, 61 %] (74) vs 52 % | 55 % [45 %, 66 %] (74) vs 53 % |

*Note.* Base rates: share of up (down) pre-windows on the 15-minute grid of the study period; flat pre-returns excluded and counted.

### Sensitivity of the median pre-event return to excluded event groups (bp; n)

| Variant | Method | Class | 5 min | 15 min | 30 min | 60 min | 240 min |
|---|---|---|---|---|---|---|---|
| without price-report headlines | A | positive | −2.2 (32) | −5.7 (32) | −9.1 (32) | +2.0 (32) | −1.2 (32) ¹ |
| without price-report headlines | A | neutral | +0.3 (186) | +1.5 (186) | +2.7 (186) | +0.0 (186) | −4.6 (186) |
| without price-report headlines | A | negative | −0.0 (23) | +4.1 (23) | +5.3 (23) | +0.6 (23) ¹ | −11.1 (23) |
| without price-report headlines | B | positive | +1.6 (29) | +3.7 (29) | +3.8 (29) | −0.1 (29) | +0.5 (29) |
| without price-report headlines | B | neutral | −0.0 (205) | +1.2 (205) | +0.8 (205) | +0.3 (205) | −4.8 (205) |
| without price-report headlines | B | negative | +4.1 (7) | −3.5 (7) | +2.4 (7) | −4.5 (7) | −33.0 (7) |
| without price-report headlines | C | positive | +0.5 (44) | +2.2 (44) | +3.2 (44) | +2.6 (44) | −1.1 (44) |
| without price-report headlines | C | neutral | −0.1 (143) | +1.1 (143) | +0.4 (143) ¹ | +0.0 (143) ¹ | −7.3 (143) |
| without price-report headlines | C | negative | +0.0 (54) | +2.2 (54) | +2.6 (54) | +1.1 (54) | +0.1 (54) ¹ |
| without co-timed / overlapping events | A | positive | −1.8 (36) | −7.5 (36) | −9.3 (34) | +1.9 (25) | −41.6 (9) ¹ |
| without co-timed / overlapping events | A | neutral | −0.0 (121) ¹ | +2.4 (121) | +3.6 (103) | +1.8 (77) | −16.6 (22) |
| without co-timed / overlapping events | A | negative | −0.9 (24) | +4.1 (24) | +1.3 (19) | −0.9 (16) | −38.7 (5) |
| without co-timed / overlapping events | B | positive | −0.7 (18) ¹ | −1.0 (18) ¹ | −0.4 (17) ¹ | −3.5 (14) | −1.4 (4) ¹ |
| without co-timed / overlapping events | B | neutral | −0.2 (156) | +2.2 (156) | +0.4 (133) | +0.6 (99) | −37.4 (32) |
| without co-timed / overlapping events | B | negative | +2.1 (7) | +3.3 (7) ¹ | +4.9 (6) | +9.2 (5) ¹ | — (0) |
| without co-timed / overlapping events | C | positive | −0.3 (33) ¹ | −1.0 (33) ¹ | −4.2 (31) ¹ | +0.2 (26) | +10.0 (6) ¹ |
| without co-timed / overlapping events | C | neutral | −0.4 (96) | +1.2 (96) | +0.3 (78) ¹ | +5.9 (56) ¹ | −44.9 (16) |
| without co-timed / overlapping events | C | negative | +0.0 (52) | +4.2 (52) | +2.6 (47) | −0.1 (36) ¹ | −39.6 (14) |
| without events with other news in the pre-window | A | positive | −1.9 (47) | −5.7 (40) | −8.6 (38) | +5.9 (32) | +37.7 (9) |
| without events with other news in the pre-window | A | neutral | +0.5 (191) | +1.4 (171) | +3.8 (143) | +5.4 (109) | +3.4 (37) ¹ |
| without events with other news in the pre-window | A | negative | −0.0 (36) | +2.8 (33) | +2.6 (27) | +4.5 (24) ¹ | −40.6 (9) |
| without events with other news in the pre-window | B | positive | +1.4 (34) | +2.6 (31) | +2.2 (24) | −0.1 (21) | +1.5 (12) |
| without events with other news in the pre-window | B | neutral | −0.0 (231) | +1.2 (205) | +2.6 (177) | +4.8 (141) | +2.8 (43) ¹ |
| without events with other news in the pre-window | B | negative | +4.1 (9) | −4.8 (8) | +1.3 (7) | +9.2 (3) ¹ | — (0) |
| without events with other news in the pre-window | C | positive | +0.5 (52) | +1.6 (49) | +4.6 (39) | +11.3 (30) | −18.1 (11) |
| without events with other news in the pre-window | C | neutral | −0.3 (148) | +0.3 (131) | −0.1 (114) | +3.4 (90) ¹ | +24.9 (26) ¹ |
| without events with other news in the pre-window | C | negative | +0.0 (74) | +3.4 (64) | +2.9 (55) | +1.9 (45) | −19.0 (18) |

*Note.* ¹ sign differs from the all-events median in the first supplementary table (26 of 135 medians).

### Pre-event and post-event return signs at the same window (counts up/up · up/down · down/up · down/down)

| Method | Class | 5 min | 15 min | 30 min | 60 min | 240 min |
|---|---|---|---|---|---|---|
| A | positive | 10 · 9 · 13 · 15 | 8 · 12 · 11 · 16 | 3 · 14 · 12 · 18 | 13 · 12 · 11 · 11 | 9 · 15 · 8 · 15 |
| A | neutral | 72 · 31 · 41 · 47 | 53 · 56 · 41 · 41 | 50 · 56 · 32 · 53 | 41 · 55 · 32 · 63 | 31 · 57 · 38 · 65 |
| A | negative | 9 · 7 · 9 · 11 | 7 · 15 · 6 · 8 | 4 · 16 · 7 · 9 | 7 · 10 · 10 · 9 | 2 · 10 · 10 · 14 |
| B | positive | 15 · 5 · 7 · 7 | 10 · 10 · 5 · 9 | 6 · 12 · 4 · 12 | 4 · 12 · 5 · 13 | 5 · 13 · 5 · 11 |
| B | neutral | 73 · 39 · 55 · 64 | 57 · 70 · 49 · 55 | 49 · 71 · 44 · 67 | 55 · 63 · 45 · 68 | 34 · 69 · 50 · 78 |
| B | negative | 3 · 3 · 1 · 2 | 1 · 3 · 4 · 1 | 2 · 3 · 3 · 1 | 2 · 2 · 3 · 2 | 3 · 0 · 1 · 5 |
| C | positive | 17 · 11 · 15 · 9 | 16 · 12 · 12 · 12 | 11 · 15 · 16 · 10 | 12 · 16 · 9 · 15 | 11 · 13 · 11 · 17 |
| C | neutral | 54 · 17 · 31 · 46 | 38 · 42 · 33 · 35 | 35 · 39 · 22 · 52 | 29 · 43 · 29 · 47 | 18 · 49 · 29 · 52 |
| C | negative | 20 · 19 · 17 · 18 | 14 · 29 · 13 · 18 | 11 · 32 · 13 · 18 | 20 · 18 · 15 · 21 | 13 · 20 · 16 · 25 |

*Note.* Post-event signs are the official experiment's returns over [t0, t0 + w); first sign pre-event, second post-event.

## 3. Findings ([R] §5, binding wording)

1. **Pre-event movement is small** (within ±10 bp up to 60 minutes for every method and class) and **not systematically in the class direction**; post-event movement (EXP-02) is of similar small size. The pre/post sign contingency shows no dominant same-sign pattern (for example, A positive at 30 minutes: up/up 3, up/down 14, down/up 12, down/down 18).
2. **No method shows consistent anticipation.** The single anticipation interval that excludes its base rate (A positive, 30 minutes, 0.36 vs 0.50) points *against* the class direction.
3. **Interval counts.** The all-events tables contain **45 median intervals** (3 methods × 3 classes × 5 windows) and **30 anticipation-share intervals** (3 methods × 2 polar classes × 5 windows), i.e. **75 intervals**. 43 of 45 median intervals include zero and 29 of 30 anticipation intervals include the base rate, so **3 of 75 intervals exclude their reference value**: the medians of A positive at 30 minutes (−8.8 bp) and A neutral at 15 minutes (+2.0 bp), and the anticipation share of A positive at 30 minutes (0.36 vs 0.50). These isolated exclusions are reported descriptively and are not interpreted as findings; they are not attributed to any cause. With 75 intervals, anti-conservative CIs and no multiplicity correction, isolated exclusions do not by themselves indicate a systematic pre-event pattern.
4. **Fragility.** Excluding price-report, co-timed or overlapping, or pre-event-news events flips the sign of 26 of 135 medians.
5. **Drift.** At 240 minutes the medians are mostly negative, as is the baseline (−34.9 bp), which reflects the period's drift rather than the news classes [X].
6. **Does the market anticipate news?** Not shown, and not identifiable with these timestamps. The data are consistent with no systematic pre-event movement in the class direction **relative to the first GDELT observation**. Because first observation is not publication, this is evidence neither for nor against market anticipation or information leakage.
7. **Resolution by window.** The 5-minute pre-window is **below** the 15-minute first-observation resolution, the 15-minute pre-window is **equal** to it, and the 30–240-minute pre-windows are **above** it; only the latter can separate pre-event movement from timestamp error at all.
8. **Alternative explanations** for pre-event movement (delayed GDELT observation, earlier publication elsewhere, information diffusion, price-report articles) are all possible and cannot be distinguished without publication or first-availability timestamps per source.

## 4. Data needed for a stronger design ([R] §5)

Per-article publication timestamps from the original publishers (with time zones), the first appearance on wire services or social media, minute-level or finer event times, a larger multi-regime sample, and possibly order-book or trade data around events.

*Terminology note.* An earlier findings summary stated "two intervals … out of 90"; that count does not correspond to the table structure and is not used. The count of 75 intervals (45 + 30) above follows the binding review v1.1 [R §5, SC-05].
