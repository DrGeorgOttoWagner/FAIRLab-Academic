# Illustrated user guide

Everything shown is research output. Nothing is investment advice.

*All screenshots: Owner view on Academic PROD, FAIRLab Release 1.0 (`2abed49`), 2026-12-09, unmodified. The Academic Evaluator uses the same pages without LLM-based analysis; see [6. Who may do what](#6-who-may-do-what).*

## 1. Start on the Overview

[![Overview: live market on 5m, timeframe buttons](../assets/screenshots/r1/FAIRLab_R1.0_01-01_overview_live_market_5m_top.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_01-01_overview_live_market_5m_top.jpg)

*Overview, live market on 5m. Choose the timeframe with the buttons 1m to 1W. Owner view.*

| Element | What it does |
|---|---|
| Live Market / Historical Analysis | Switches between current candles and the frozen research events |
| 1m to 1W | Chooses one of seven timeframes |
| Yellow-brown bar | Tells you when the chart and the shown result use different timeframes |
| Markers on the chart | Research events, assessments and macro releases |
| Volume, RSI | Two panels below the price |

**Changing the timeframe** starts a new analysis only if a candle of that timeframe has closed since the last one. A finished result keeps its own timeframe.

[![Overview: indicators panel, display only](../assets/screenshots/r1/FAIRLab_R1.0_01-04_overview_indicators_display_panel.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_01-04_overview_indicators_display_panel.jpg)

*Indicators (display only): overlays and panels such as EMA, support and resistance, Fibonacci, MACD, ATR and ADX. Hiding an indicator changes neither the calculation nor the evidence. Owner view.*

[![Overview: marker detail of the latest stored direction](../assets/screenshots/r1/FAIRLab_R1.0_01-05_overview_marker_detail_market_analyst.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_01-05_overview_marker_detail_market_analyst.jpg)

*"Open the latest stored direction" opens the marker detail: findings per timeframe, ATR as value and % of price, limitations. Owner view.*

[![Overview: historical analysis by date and news event](../assets/screenshots/r1/FAIRLab_R1.0_01-09_overview_historical_analysis_selected_news_event.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_01-09_overview_historical_analysis_selected_news_event.jpg)

*Historical Analysis: enter a date and time, or step with Previous news / Next news; Market Reaction analysis opens the measured windows. Owner view.*

## 2. Run the team

1. Open **AI Orchestration**.
2. Choose the timeframe of the next run.
3. Press **Run all agents**.
4. Read the **left** box first: it comes from fixed, versioned rules and decides (D-194).
5. The **right** box, if present, is an LLM reading from a manual Owner run. It explains and decides nothing. The page says when it is older.

If the rules have too little evidence, the Orchestrator **abstains**. Runs recorded before the deterministic policy keep their original state ("abstained, policy pending").

[![Central AI Orchestrator: Agent Activity Center for the latest run](../assets/screenshots/r1/FAIRLab_R1.0_02-03_orchestrator_activity_center_latest_run.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_02-03_orchestrator_activity_center_latest_run.jpg)

*Agent Activity Center for the latest run: progress and duration per agent, execution timeline and agent detail. Owner view.*

## 3. Read one agent

| Line | Meaning |
|---|---|
| Current status | Whether the result is usable, and how confident it is |
| Execution mode | Fixed rules or LLM-based |
| Analysis timeframe | The timeframe of the shown result |
| Shown result | Latest team run or latest individual run |
| Run agent now | Runs only this agent; the team result stays |

Below the operational analysis, each agent page has a section **Scientific methodology and published evidence** (official, read-only).

[![News Agent: chart with the historical dataset events](../assets/screenshots/r1/FAIRLab_R1.0_03-04_news_agent_chart_historical_dataset_events.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_03-04_news_agent_chart_historical_dataset_events.jpg)

*News Agent: switch the chart to the historical dataset (274 events) and pick an event from the list. Owner view.*

[![News Agent: detail dialog of a dataset event](../assets/screenshots/r1/FAIRLab_R1.0_03-05_news_agent_dataset_event_detail_dialog.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_03-05_news_agent_dataset_event_detail_dialog.jpg)

*Inspect opens the event: first-observed time, rights basis, sentiment assessment and observed market reaction. Owner view.*

[![Macro Agent: Economic Calendar](../assets/screenshots/r1/FAIRLab_R1.0_05-04_macro_economic_calendar_this_week_methodology.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_05-04_macro_economic_calendar_this_week_methodology.jpg)

*Macro Agent, Economic Calendar: filter by day, impact, country and category; countdown and risk window per release. Owner view.*

## 4. Look at the research

| Tab | Content |
|---|---|
| Live Classification | Current headlines read by Methods A, B and C; classify your own headline |
| Datasets | Data and licences |
| Models & Training | The three methods |
| Benchmark | EXP-01 on SEntFiN E1 and E2 |
| Experiments | Runs and their records |
| Research Results | Official and supplementary results, kept apart |

[![AI Research Lab: classify your own headline](../assets/screenshots/r1/FAIRLab_R1.0_07-02_live_classification_table_classify_own_headline.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-02_live_classification_table_classify_own_headline.jpg)

*Classify your own headline: up to 20 headlines, one per line. Uses the operational models activated for live use, not official results; nothing is stored. Owner view.*

[![AI Research Lab: Benchmark with the population switched to E2](../assets/screenshots/r1/FAIRLab_R1.0_07-12_benchmark_exp01_e2_sensitivity.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-12_benchmark_exp01_e2_sensitivity.jpg)

*Benchmark: switch the evaluation population to SEntFiN E2 (sensitivity, n = 1,588). Owner view.*

## 5. Investigate the market reaction

[![Market Reaction: highlight a method](../assets/screenshots/r1/FAIRLab_R1.0_08-03_market_reaction_method_a_highlighted.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-03_market_reaction_method_a_highlighted.jpg)

*Highlight a method: Methods A, B and C stay side by side; the selection highlights one and colours the news markers on the Overview. Owner view.*

[![Market Reaction: price-report exclusion at 60 minutes](../assets/screenshots/r1/FAIRLab_R1.0_08-06_market_reaction_price_report_exclusion_60min.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-06_market_reaction_price_report_exclusion_60min.jpg)

*Exclude price-report headlines from the positive and negative classes (60 min); the neutral and unclassified groups stay unchanged. Owner view.*

[![Market Reaction: historical news events](../assets/screenshots/r1/FAIRLab_R1.0_08-08_market_reaction_base_rates_historical_events.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-08_market_reaction_base_rates_historical_events.jpg)

*Historical news events: filter by period, window, sentiment, expected impact, Fear & Greed and quality flag; export CSV with the reproducibility manifest. Owner view.*

[![Market Reaction: event-level inspection](../assets/screenshots/r1/FAIRLab_R1.0_08-13_market_reaction_event_level_inspection_dialog.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_08-13_market_reaction_event_level_inspection_dialog.jpg)

*Inspect opens one event with its observed market reaction per window. Owner view; the EXT-01 column is supplementary research.*

## 6. Who may do what

| Role | Runs | LLM | Administration |
|---|---|---|---|
| Owner | Yes | Yes, started by hand, through the isolated Owner AI Worker | Yes |
| Other administrator | Fixed rules only | No | Yes, without owner-only controls |
| Researcher | Fixed rules only | No | No |
| Academic Evaluator | Own deterministic agent and team runs; published results; inference on own texts | No | No |
| Academic User | Role defined; not used in the evaluation instance | n/a | n/a |

The Owner's private AI resources are used on Academic PROD only through the Owner AI Worker, and only for manual runs started by the Owner. Scheduled and event-driven runs never use it. The Academic Evaluator never uses it, and Bring Your Own AI is switched off.

See also [Academic access](ACADEMIC_ACCESS.md) and [Use cases](../02_requirements/USE_CASES.md).
