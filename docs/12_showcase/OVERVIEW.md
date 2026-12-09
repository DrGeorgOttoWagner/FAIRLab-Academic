# Overview

[![Overview: BTC/USDT live market on 4H with research news, team assessments and macro releases](../assets/screenshots/r1/FAIRLab_R1.0_01-02_overview_live_market_4h_markers.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_01-02_overview_live_market_4h_markers.jpg)

*Overview, live market on 4H with the analysis markers. Owner view. Screenshot on Academic PROD, FAIRLab Release 1.0 (`2abed49`), 2026-12-09. Shown in full, unedited.*

**What you see**

- Left: menu with all components; top right: theme, system status, **Release 1.0**
- Live Market / Historical Analysis; 1m to 1W: seven timeframes
- Markers: research news events (numbered circles), team assessments, macro releases (FOMC, CPI, PPI, EMP), hollow replay arrows of the technical rule
- Below the price chart: volume and RSI; **Indicators (display only)** adds overlays and panels
- Legend: filled marker = technical direction corroborated by news sentiment; outlined = technical only; purple square = abstained (policy pending)
- Bottom: the live news ticker

[![Overview: historical analysis at a selected news event](../assets/screenshots/r1/FAIRLab_R1.0_01-09_overview_historical_analysis_selected_news_event.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_01-09_overview_historical_analysis_selected_news_event.jpg)

*Overview, Historical Analysis at a chosen date and news event of the frozen dataset (274 events, 2026-09-28 to 2026-11-27). Owner view.*

[![Overview: marker detail of a stored Market Analyst direction](../assets/screenshots/r1/FAIRLab_R1.0_01-05_overview_marker_detail_market_analyst.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_01-05_overview_marker_detail_market_analyst.jpg)

*Overview, marker detail of a stored Market Analyst direction: findings per timeframe, ATR as value and % of price, ADX with one decimal, limitations. Owner view.*

**Owner and Academic Evaluator**

- Both roles use the same page.
- The Academic Evaluator's own analyses are deterministic and stored as the Evaluator's personal runs, separate from other users and from the published results. LLM-based analysis is not available to the Evaluator.

| | |
|---|---|
| Purpose | A first look at BTC/USDT: chart, current results of all components. |
| Functions | Seven timeframes; live and historical analysis; previous/next news; marker detail; display-only indicators. A new analysis starts when a candle has closed since the last one. |
| Input | Market data, results of all components |
| Output | Integrated view |
| Known limits | Shows research labels, not advice. A marker next to a price move shows an association in time, never a cause. |

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md).
