# FAIRLab-Academic

Documentation of **FAIRLab Release 1**, a Financial AI Research Laboratory (IU M.Sc. Applied Artificial Intelligence, DLMAIERAFT02, Task 2).

**Field:** artificial intelligence, FinTech and digital asset markets (BTC/USDT).

![Research framework](docs/assets/figures/fig_research_framework.svg)

## Findings

| Question | Finding |
|---|---|
| **RQ1** Classification | FinBERT agreed most often with human labels on 7,795 headlines: accuracy 73.1 %, against 54.3 % (rules) and 49.6 % (TF-IDF). The rule engine was better on negative precision and neutral recall |
| **RQ2** Market reaction | **No robust, consistent link** between tone and the later BTC/USDT direction was established (274 events) |
| **RQ3** Difference between methods | The methods labelled Bitcoin headlines very differently (Fleiss' κ 0.106). No method had a stable advantage |
| **RQ4** Limits | One asset, two months, no human-labelled Bitcoin headlines, 15-minute time grid, small groups, one omitted sensitivity view |

![Classification performance](docs/assets/figures/fig_exp01_performance.svg)

![Direction agreement](docs/assets/figures/fig_exp02_agreement.svg)

## System

![Architecture](docs/03_architecture/diagrams/uml_component_overview.svg)

## Application screenshots

> Preview: genuine screenshots from a preview from the rehearsal build `7a0a7ab-plus-e680ad9-llm`, not the accepted release. All pictures: [Application showcase](docs/12_showcase/README.md).

### Overview with the BTC/USDT chart and the analysis markers

![Overview with the BTC/USDT chart and the analysis markers](docs/assets/screenshots/overview.png)

### Central AI Orchestrator: fixed-rule assessment (left) and LLM-based assessment (right)

![Central AI Orchestrator: fixed-rule assessment (left) and LLM-based assessment (right)](docs/assets/screenshots/orchestrator.png)

### News Agent: status and the two analyses side by side

![News Agent: status and the two analyses side by side](docs/assets/screenshots/news_agent.png)

### Market Sentiment Agent for Methods A, B and C

![Market Sentiment Agent for Methods A, B and C](docs/assets/screenshots/market_sentiment_agent.png)

### Market Analyst Agent: technical assessment

![Market Analyst Agent: technical assessment](docs/assets/screenshots/market_analyst_agent.png)

### AI Research Lab: official benchmark of Methods A, B and C on SEntFiN E1

![AI Research Lab: official benchmark of Methods A, B and C on SEntFiN E1](docs/assets/screenshots/ai_research_lab.png)

## Contents

| Topic | Document |
|---|---|
| Research questions | [01](docs/01_research/RESEARCH_OBJECTIVES_AND_QUESTIONS.md) |
| Requirements | [02](docs/02_requirements/REQUIREMENTS_ENGINEERING.md) |
| Architecture | [System](docs/03_architecture/SYSTEM_ARCHITECTURE.md), [software](docs/03_architecture/SOFTWARE_ARCHITECTURE.md), [diagrams](docs/03_architecture/DIAGRAMS.md) |
| Methodology | [04](docs/04_methodology/RESEARCH_METHODOLOGY.md) |
| Data and statistics | [Data dictionary](docs/04_methodology/DATA_DICTIONARY.md), [formulas](docs/04_methodology/STATISTICS.md) |
| Use cases | [02](docs/02_requirements/USE_CASES.md) |
| User guide | [12](docs/12_showcase/USER_GUIDE.md) |
| AI methods | [11](docs/11_methods/README.md) |
| Results | [EXP-01](docs/05_results/EXP-01_RESULTS.md), [EXP-02](docs/05_results/EXP-02_RESULTS.md), [EXT-01](docs/05_results/EXT-01_RESULTS.md), [EXT-02](docs/05_results/EXT-02_RESULTS.md), [figures](docs/05_results/FIGURES.md) |
| Verification | [06](docs/06_verification/VERIFICATION_AND_VALIDATION.md), [reproducibility](docs/08_reproducibility/REPRODUCIBILITY_AND_TRACEABILITY.md) |
| Limitations | [07](docs/07_limitations/SCIENTIFIC_LIMITATIONS.md) |
| Showcase | [12](docs/12_showcase/README.md) |
| Business potential | [13](docs/13_business/BUSINESS_POTENTIAL.md) |
| Future research | [15](docs/15_future/FUTURE_RESEARCH.md) |
| References | [10](docs/10_references/REFERENCES.md) |
| Status, scope and rights | [Release](docs/14_governance/RELEASE_AND_STATUS.md), [scope](docs/14_governance/SCOPE_AND_IP.md), [source keys](docs/14_governance/SOURCE_KEYS.md) |

**Portal (planned, not in operation):** https://fairlab.georgottowagner.com

**Source code** is not here. It stays in a separate, permanently private repository.

**Author and citation:** see `CITATION.cff` (proposal; author name to be completed). **Rights:** all rights reserved until the Owner chooses a licence.

Build the website locally: see `BUILD.md`.
