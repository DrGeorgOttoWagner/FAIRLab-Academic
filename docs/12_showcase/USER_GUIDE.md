# Illustrated user guide

Everything shown is research output. Nothing is investment advice.

## 1. Start on the Overview

[![Overview](../assets/screenshots/overview.png)](../assets/screenshots/overview.png)

*Overview. Screenshot by the Owner, 2026-12-03; preview from the rehearsal build `7a0a7ab-plus-e680ad9-llm`, not the accepted release.*

| Element | What it does |
|---|---|
| Live Market / Historical Analysis | Switches between current candles and the frozen research events |
| 1m to 1W | Chooses one of seven timeframes |
| Yellow-brown bar | Tells you when the chart and the shown result use different timeframes |
| Markers on the chart | Research events and assessments |
| Volume, RSI | Two panels below the price |

**Changing the timeframe** starts a new analysis only if a candle of that timeframe has closed since the last one. A finished result keeps its own timeframe.

## 2. Run the team

[![Central AI Orchestrator](../assets/screenshots/orchestrator.png)](../assets/screenshots/orchestrator.png)

*Central AI Orchestrator. Screenshot by the Owner, 2026-12-03; preview from the rehearsal build `7a0a7ab-plus-e680ad9-llm`, not the accepted release.*

1. Open **AI Orchestration**.
2. Choose the timeframe of the next run.
3. Press **Run all agents**.
4. Read the **left** box first: it comes from fixed rules and decides.
5. The **right** box, if present, is an LLM reading. It decides nothing. The page says when it is older.

If the rules have too little evidence, or the direction rule is switched off, the Orchestrator **abstains**.

## 3. Read one agent

[![Market Analyst Agent](../assets/screenshots/market_analyst_agent.png)](../assets/screenshots/market_analyst_agent.png)

*Market Analyst Agent. Screenshot by the Owner, 2026-12-03; preview from the rehearsal build `7a0a7ab-plus-e680ad9-llm`, not the accepted release.*

| Line | Meaning |
|---|---|
| Current status | Whether the result is usable, and how confident it is |
| Execution mode | Fixed rules or LLM-based |
| Analysis timeframe | The timeframe of the shown result |
| Shown result | Team run or single run |
| Run agent now | Runs only this agent; the team result stays |

## 4. Look at the research

[![AI Research Lab, Benchmark](../assets/screenshots/ai_research_lab.png)](../assets/screenshots/ai_research_lab.png)

*AI Research Lab, Benchmark. Screenshot by the Owner, 2026-12-03; preview from the rehearsal build `7a0a7ab-plus-e680ad9-llm`, not the accepted release.*

| Tab | Content |
|---|---|
| Live Classification | Current headlines read by Methods A, B and C |
| Datasets | Data and licences |
| Models & Training | The three methods |
| Benchmark | EXP-01 |
| Experiments | Runs and their records |
| Research Results | Official and supplementary results, kept apart |

## 5. Who may do what

| Role | Runs | LLM | Administration |
|---|---|---|---|
| Owner | Yes | Yes, by hand, on DEV | Yes |
| Other administrator | Fixed rules only | No | Yes, without owner-only controls |
| Researcher | Fixed rules only | No | No |
| Academic Evaluator | No | No | No |
| Academic User | **Planned** | Own key **planned** | No |

See also [Academic access](ACADEMIC_ACCESS.md) and [Use cases](../02_requirements/USE_CASES.md).
