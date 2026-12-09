# Agents and Central AI Orchestrator

[![Four agents and the deterministic Orchestrator.](../assets/figures/fig_agents_orchestrator.svg)](../assets/figures/fig_agents_orchestrator.svg)

[Open full size (SVG)](../assets/figures/fig_agents_orchestrator.svg)

*Four agents and the deterministic Orchestrator. Source: own illustration.*

| Agent | Reads | Reports | Limits |
|---|---|---|---|
| News Agent | News items, story clusters, calendar | Coverage, themes, sources | Gives no direction |
| Market Sentiment Agent | Labels of Methods A, B and C; Fear & Greed | Distributions, agreement, rule band | Prefers no method |
| Macro Agent | FOMC statements and minutes, calendar | Policy tone | Tone has no market direction |
| Market Analyst Agent | Closed candles, up to three timeframes | Technical direction | Uses engines reused from the author's prior work |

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

An external language model can add its own reading. It is started by hand, by the Owner only; on Academic PROD it runs through an isolated Owner AI Worker (own credential store, signed requests, budgets, own log). It sees only released data, has no decision authority and changes nothing. Scheduled and event-driven runs never use it. The Academic Evaluator can never use the Owner's private AI resources; Bring Your Own AI is implemented but switched off in Release 1.0 and was not tested in the independent acceptance.

## Deterministic decision authority (D-194)

The Orchestrator's integrated assessment follows the fixed, versioned rules D1–D6 above (active on Academic PROD since 2026-12-08). LLM output explains and never changes a deterministic output. Runs recorded before the policy keep their original state (abstained, policy pending).

## Confidence of the Macro Agent

The Macro Agent's confidence and uncertainty are coarse rule-based levels: confidence follows the number of lexicon and data-surprise signals and internal consistency checks; uncertainty counts those checks. They are not calibrated probabilities, not validated predictive performance, and are not adjusted for a news-only basis. A refinement is a research direction for R2.

## What was not tested

The agents, the rule table and the LLM assessments were checked for **function**. Whether they help analysts was **not** evaluated. They take no part in the experiments.

More: [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md).
