---
hide: [navigation, toc]
---

<div class="hero" markdown>

# FAIR<span class="g">Lab</span>

**Financial AI Research Laboratory**

How do computers read financial news, and what did Bitcoin do next? A research platform with three AI methods, four agents and a study that also reports what did not work.

[See the application](12_showcase/README.md){ .md-button .md-button--primary } [See the results](05_results/FIGURES.md){ .md-button }

</div>

[![FAIRLab Overview](assets/screenshots/overview.png)](12_showcase/README.md)

<div class="grid cards" markdown>

- **Three methods, one test**

    Rules, TF-IDF with logistic regression, and FinBERT on 7,795 human-labelled headlines.

    [AI methods](11_methods/README.md)

- **A market study from first observation**

    274 events. Windows start when GDELT **first observed** a headline, on a 15-minute grid. This is **not** the publication time.

    [Methodology](04_methodology/RESEARCH_METHODOLOGY.md)

- **Four agents, fixed rules**

    An Orchestrator combines four reports. LLM output never decides.

    [Agents](11_methods/AGENTS.md)

- **Checked and protected**

    Frozen records, hashes, and a status for every table.

    [Verification](06_verification/VERIFICATION_AND_VALIDATION.md)

</div>

## Findings

| Question | Finding |
|---|---|
| **RQ1** Classification | FinBERT agreed most often with human labels on 7,795 headlines: accuracy 73.1 %, against 54.3 % (rules) and 49.6 % (TF-IDF). The rule engine was better on negative precision and neutral recall |
| **RQ2** Market reaction | **No robust, consistent link** between tone and the later BTC/USDT direction was established (274 events) |
| **RQ3** Difference between methods | The methods labelled Bitcoin headlines very differently (Fleiss' κ 0.106). No method had a stable advantage |
| **RQ4** Limits | One asset, two months, no human-labelled Bitcoin headlines, 15-minute time grid, small groups, one omitted sensitivity view |

Negative and inconclusive findings count as much as positive ones. Nothing here is investment advice.

[![Classification performance](assets/figures/fig_exp01_performance.svg)](assets/figures/fig_exp01_performance.svg)

[Open full size (SVG)](assets/figures/fig_exp01_performance.svg)

*EXP-01, official Tables 1 and 2.*

[![Direction agreement](assets/figures/fig_exp02_agreement.svg)](assets/figures/fig_exp02_agreement.svg)

[Open full size (SVG)](assets/figures/fig_exp02_agreement.svg)

*EXP-02, official Table 8. Descriptive, no test.*

## How it fits together

[![Research framework](assets/figures/fig_research_framework.svg)](assets/figures/fig_research_framework.svg)

[Open full size (SVG)](assets/figures/fig_research_framework.svg)

[![System architecture](03_architecture/diagrams/uml_component_overview.svg)](03_architecture/diagrams/uml_component_overview.svg)

[Open full size (SVG)](03_architecture/diagrams/uml_component_overview.svg)

## Inside the application

| | |
|---|---|
| [![Orchestrator](assets/screenshots/orchestrator.png)](12_showcase/ORCHESTRATOR.md) **Orchestrator** | [![Market Analyst](assets/screenshots/market_analyst_agent.png)](12_showcase/MARKET_ANALYST_AGENT.md) **Market Analyst** |
| [![Sentiment](assets/screenshots/market_sentiment_agent.png)](12_showcase/MARKET_SENTIMENT_AGENT.md) **Market Sentiment** | [![Research Lab](assets/screenshots/ai_research_lab.png)](12_showcase/AI_RESEARCH_LAB.md) **AI Research Lab** |

*Screenshot by the Owner, 2026-12-03; preview from the rehearsal build `7a0a7ab-plus-e680ad9-llm`, not the accepted release.*

## What is mine, what is reused

| Part | Origin |
|---|---|
| Study, experiments, agents in their R1 form, Orchestrator rules, Research Lab | Developed in this project |
| Rule-based engine (Method A), technical analysis, base of news and orchestration | Reused from FinTechAdvisor, the author's earlier work |
| Parts of the orchestration base | Derived from TradingAgents (Apache-2.0) |
| FinBERT, scikit-learn, PyTorch, datasets | Third parties, see [References](10_references/REFERENCES.md) |

The source code is in a separate, permanently private repository.
