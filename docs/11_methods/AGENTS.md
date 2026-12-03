# Agents and Central AI Orchestrator

[![Four agents and the deterministic Orchestrator.](../assets/figures/fig_agents_orchestrator.svg)](../assets/figures/fig_agents_orchestrator.svg)

[Open full size (SVG)](../assets/figures/fig_agents_orchestrator.svg)

*Four agents and the deterministic Orchestrator. Source: own illustration.*

| Agent | Reads | Reports | Limits |
|---|---|---|---|
| News Agent | News items, story clusters, calendar | Coverage, themes, sources | Gives no direction |
| Market Sentiment Agent | Labels of Methods A, B and C; Fear & Greed | Distributions, agreement, rule band | Prefers no method |
| Macro Agent | FOMC statements and minutes, calendar | Policy tone | Tone has no market direction |
| Market Analyst Agent | Closed candles, up to three timeframes | Technical direction | Uses engines reused from FinTechAdvisor |

## How the Orchestrator decides

A fixed, versioned rule table. No voting, no weights.

| Step | Situation | Result |
|---|---|---|
| D1 | Technical direction missing, invalid or too old | No assessment (abstains) |
| D2 | Technical direction conflicting | Conflicting |
| D3 | Technical direction neutral | Neutral |
| D4 | Bullish or bearish, news sentiment opposite | Conflicting |
| D5 | Bullish or bearish, news sentiment agrees | Direction, corroborated by news sentiment |
| D6 | Bullish or bearish, news sentiment not usable or neutral | Direction, technical only |

Fear & Greed and macro tone are context only.

## Optional LLM assessment

An external language model can add its own reading. It is started by hand, by the owner account only, on DEV. It sees only released data, has no decision authority and changes nothing. Scheduled and event-driven runs never use it.

## What was not tested

The agents, the rule table and the LLM assessments were checked for **function**. Whether they help analysts was **not** evaluated. They take no part in the experiments.

More: [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md).
