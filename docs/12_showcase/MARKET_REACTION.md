# Market Reaction

[![Market Reaction: research objective and visual summary](../assets/screenshots/r1/FAIRLab_R1.0_08-01_market_reaction_objective_visual_summary.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-01_market_reaction_objective_visual_summary.jpg)

*Market Reaction: research objective, visual summary and market-reaction statistics of the official experiment EXP-02. Owner view. Screenshot on Academic PROD, FAIRLab Release 1.0 (`2abed49`), 2026-12-09. Shown in full, unedited.*

**What you see**

- Research objective and the scientific run on the FAIRLAB BTC News Dataset v1.0
- Notice: observed association, not causation; event time = first observed by GDELT; exploratory confidence intervals
- Median return per window (5, 15, 30, 60, 240 min) by event group against the baseline without observed news
- Direction agreement with the sign of the return (60 min) against the unconditional base rate
- Statistics table: 274 of 274 events complete (222 distinct first-observed times)

The page shows the official experiment **EXP-02**. The official numbers are on the [EXP-02 page](../05_results/EXP-02_RESULTS.md).

[![Market Reaction: statistics, baseline and direction agreement](../assets/screenshots/r1/FAIRLab_R1.0_08-02_market_reaction_statistics_baseline_direction_agreement.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-02_market_reaction_statistics_baseline_direction_agreement.jpg)

*Statistics by Fear & Greed and sentiment, events without flagged items, direction agreement with base rates, and the comparison by sentiment method. Owner view.*

[![Market Reaction: Method A highlighted](../assets/screenshots/r1/FAIRLab_R1.0_08-03_market_reaction_method_a_highlighted.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-03_market_reaction_method_a_highlighted.jpg)

*Comparison by sentiment method with Method A highlighted. Methods A, B and C are always shown side by side; the selection only highlights one and colours the news markers on the Overview. Owner view.*

[![Market Reaction: price-report exclusion at 240 minutes](../assets/screenshots/r1/FAIRLab_R1.0_08-07_market_reaction_price_report_exclusion_240min.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-07_market_reaction_price_report_exclusion_240min.jpg)

*Window 240 min with price-report headlines excluded from the positive and negative classes: Method A positive, without price-report headlines, 31.2 %, n 32. Owner view.*

[![Market Reaction: base rates and historical news events](../assets/screenshots/r1/FAIRLab_R1.0_08-08_market_reaction_base_rates_historical_events.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-08_market_reaction_base_rates_historical_events.jpg)

*Direction agreement by method against the unconditional base rates, then the historical news events with filters, quality flags and the CSV export with reproducibility manifest. Owner view.*

[![Market Reaction: event-level inspection dialog](../assets/screenshots/r1/FAIRLab_R1.0_08-13_market_reaction_event_level_inspection_dialog.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-13_market_reaction_event_level_inspection_dialog.jpg)

*Inspection of one event: source, first-observed time, rights basis, sentiment assessment and observed market reaction per window. Owner view; the EXT-01 column is supplementary research.*

[![Market Reaction: research methodology, provenance and limitations](../assets/screenshots/r1/FAIRLab_R1.0_08-12_market_reaction_methodology_provenance_limitations.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-12_market_reaction_methodology_provenance_limitations.jpg)

*Research Methodology & Provenance: dataset, news source, market data, baseline, direction agreement, uncertainty, limitations and reproducibility. Above it, the EXT-02 case studies of the Owner view.*

**Rounding.** Displayed percentages round half to even on exact ties, like the official tables: 10/32 = 31.25 % is shown as 31.2 %.

**Owner and Academic Evaluator.** EXP-02 is published to the Academic Evaluator. The supplementary EXT-01 and EXT-02 views on this page are Owner only in the app; they are documented in [EXT-01](../05_results/EXT-01_RESULTS.md) and [EXT-02](../05_results/EXT-02_RESULTS.md).

| | |
|---|---|
| Purpose | Shows what the market did around news events. |
| Functions | Event windows, baseline, direction agreement, comparison by method, price-report exclusion, flags, single articles, CSV export. |
| Input | Official market-reaction run |
| Output | Returns and ratios per event |
| Known limits | Describes; does not explain causes. Small classes give wide intervals; no hypothesis tests on subgroups. |

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md).
