# Macro Agent

[![Macro Agent: release list, detailed evidence, confidence and uncertainty](../assets/screenshots/r1/FAIRLab_R1.0_05-02_macro_release_list_detailed_evidence_uncertainty.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_05-02_macro_release_list_detailed_evidence_uncertainty.jpg)

*Macro Agent: macro releases on the chart, latest analysis with detailed evidence, confidence and limitations. Owner view. Screenshot on Academic PROD, FAIRLab Release 1.0 (`2abed49`), 2026-12-09. Shown in full, unedited.*

**What you see**

- Macro releases: released (on the chart) and scheduled, not yet observed
- Main conclusion: rule-based policy tone hawkish, guidance none, news-based (no official macroeconomic data)
- Detailed evidence: lexicon score, internal uncertainty (rule checks), data surprises unavailable, affected markets
- Why no official Fed text was used: no FOMC statement or minutes in the 14 days before the analysis; the latest known policy context is shown for orientation only
- Heuristic confidence and limitations

[![Macro Agent: identity, analysis and chart with release markers](../assets/screenshots/r1/FAIRLab_R1.0_05-01_macro_identity_analysis_chart_release_markers.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_05-01_macro_identity_analysis_chart_release_markers.jpg)

*Identity and status, deterministic analysis (Hawkish) and the chart with FOMC, CPI, PPI and EMP release markers. No LLM-based analysis of this agent is stored. Owner view.*

[![Macro Agent: Economic Calendar and methodology](../assets/screenshots/r1/FAIRLab_R1.0_05-04_macro_economic_calendar_this_week_methodology.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_05-04_macro_economic_calendar_this_week_methodology.jpg)

*Economic Calendar for this week, then the scientific methodology and agent responsibilities. Owner view.*

[![Macro Agent: published evidence and limitations](../assets/screenshots/r1/FAIRLab_R1.0_05-05_macro_published_evidence_limitations.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_05-05_macro_published_evidence_limitations.jpg)

*Approved aggregate information, approved historical results, the EXP-02 macro-release sensitivity view, publication status and limitations. Owner view.*

**Release markers.** The chart marks FOMC decisions, CPI, PPI and the Employment Situation (EMP). BLS schedule data are available from November 2026. Markers use the official scheduled time; the sources state no observed publication time. Scheduled events are never treated as observed.

**Confidence and uncertainty.** Heuristic confidence and internal uncertainty are coarse rule-based levels: confidence follows the number of lexicon and data-surprise signals and the internal consistency checks. They are not calibrated probabilities, and they are not adjusted for a news-only basis. This is an accepted limitation of R1.0.

**Owner and Academic Evaluator**

- Both roles use the same page: the operational analysis first, then **Scientific methodology and published evidence** (official, read-only).
- The Academic Evaluator can run this agent deterministically. The run is stored as the Evaluator's personal run, separate from other users and from the published results.
- LLM-based analysis is Owner only, started by hand through the isolated Owner AI Worker. It is never available to the Evaluator; Bring Your Own AI is switched off.

| | |
|---|---|
| Purpose | Reads official central-bank texts and the release calendar. |
| Functions | FOMC statements and minutes, release calendar, macro-release flags; news-based reading when no official text is available. |
| Input | Official texts, calendar, macro news |
| Output | Policy tone, guidance |
| Known limits | Tone has no market direction. Release values and consensus forecasts are not shown, because no authorised source provides them. |

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md).
