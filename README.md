# FAIRLab — Financial AI Research Laboratory

**From unstructured information to structured financial intelligence.**

Artificial Intelligence · FinTech · Digital Asset Markets · Systems & Software Engineering

[![FAIRLab Overview: the BTC/USDT chart with the analysis markers](docs/assets/screenshots/r1/FAIRLab_R1.0_01-02_overview_live_market_4h_markers.jpg)](docs/12_showcase/OVERVIEW.md)

*FAIRLab Release 1.0 Overview: the BTC/USDT chart (4H) with the research-news, integrated-assessment, macro and replay markers. Owner view, Academic PROD, 2026-12-09.*

All pictures are unmodified screenshots of the final release (commit `2abed49`): [application showcase](docs/12_showcase/README.md).

Documentation of **FAIRLab Release 1.0**, a Financial AI Research Laboratory (IU M.Sc. Applied Artificial Intelligence, DLMAIERAFT02, Task 2).

**On this page:**
[About](#about-fairlab) ·
[Motivation](#motivation-and-research-vision) ·
[Application](#from-scientific-research-to-a-functional-application) ·
[AI methods](#integrated-artificial-intelligence-technologies) ·
[Agents](#multi-agent-financial-intelligence-architecture) ·
[Research programme](#scientific-research-programme) ·
[Findings](#scientific-findings-and-research-implications) ·
[Engineering](#systems-and-software-engineering) ·
[Integrity](#responsible-ai-and-scientific-integrity) ·
[Academic context](#academic-context-and-research-continuity) ·
[Documentation](#documentation) ·
[Resources](#project-resources)

## About FAIRLab

FAIRLab is an integrated financial artificial intelligence research platform developed to investigate the relationship
between unstructured financial information, artificial intelligence methodologies and financial market behaviour.

Modern financial markets generate vast amounts of heterogeneous information through financial news, economic
announcements, market sentiment indicators and continuously evolving market data. The challenge is not simply to
collect this information, but to transform it into structured, interpretable and scientifically verifiable analytical
evidence.

FAIRLab was conceived as a research environment in which different artificial intelligence technologies can be
applied, compared and evaluated within a common, transparent and reproducible methodological framework.

The platform combines Natural Language Processing (NLP), Machine Learning (ML), Deep Learning (DL), optional Large
Language Model (LLM) assessments, deterministic technical analysis and multi-agent orchestration.

## Motivation and research vision

Financial sentiment analysis is frequently associated with the expectation that positive or negative news can explain
or anticipate subsequent market movements. However, the linguistic sentiment of financial information, its expected
market impact and the actual observed market reaction represent three fundamentally different analytical constructs.

Furthermore, different AI methodologies may produce substantially different interpretations of the same financial
information.

FAIRLab addresses these challenges through a comparative and evidence-oriented research approach that explicitly
considers:

- Classification quality and methodological differences.
- Information availability and temporal correctness.
- Market reaction before and after the first observation of financial news.
- Technical market context across multiple timeframes.
- Data provenance, methodological limitations and uncertainty.

Release 1.0 focuses on BTC/USDT as a single-market research case study, establishing a foundation for subsequent
research into more comprehensive financial intelligence architectures.

[![Research framework](docs/assets/figures/fig_research_framework.svg)](docs/assets/figures/fig_research_framework.svg)

*Research framework. Details: [research objectives and questions](docs/01_research/RESEARCH_OBJECTIVES_AND_QUESTIONS.md).*

## From scientific research to a functional application

FAIRLab is not merely an experimental notebook or a collection of independently executed machine learning models.

It is a functional web-based research application integrating information acquisition, data processing, persistent
sentiment classification, market analysis, specialist analytical agents, controlled experimentation and interactive
result visualisation.

Its development combines scientific research with a requirements-driven Systems and Software Engineering approach,
covering stakeholder needs, functional and non-functional requirements, system architecture, software architecture,
implementation, integration, verification and validation.

The platform provides researchers with an environment in which analytical methods and their results can be inspected
systematically, rather than accepted as unexplained outputs of a black-box AI system.

The Overview at the top of this page is the application's starting point: the BTC/USDT chart on the selected
timeframe, with the analysis markers of the agents. A step-by-step tour is in the
[illustrated user guide](docs/12_showcase/USER_GUIDE.md).

## Integrated artificial intelligence technologies

FAIRLab implements three complementary sentiment classification paradigms:

### Method A — Deterministic rule-based NLP

A lexicon-based financial sentiment engine employing deterministic scoring and classification rules. Linguistic
sentiment and Expected Market Impact are maintained as separate analytical constructs.
[Method A](docs/11_methods/METHOD_A.md)

### Method B — Classical machine learning

A supervised sentiment classification model combining TF-IDF text representations with logistic regression, trained on
the Financial PhraseBank dataset and frozen before the official evaluation.
[Method B](docs/11_methods/METHOD_B.md) · [end-to-end research and ML pipeline](docs/11_methods/END_TO_END_PIPELINE.md)

### Method C — Deep learning and transformers

The pretrained FinBERT transformer provides contextual financial sentiment classification. Its performance is
evaluated without additional fine-tuning within this project.
[Method C](docs/11_methods/METHOD_C.md)

These three methods operate within a shared analytical framework, enabling direct comparisons of classification
performance, agreement, disagreement and relationships with observed market behaviour.

[![How the three methods process a headline](docs/assets/figures/fig_methods_processing.svg)](docs/11_methods/README.md)

*How the three methods process a headline. More: [AI methods](docs/11_methods/README.md).*

## Multi-agent financial intelligence architecture

FAIRLab integrates four specialist analytical agents, coordinated by a Central AI Orchestrator.

[![Four agents and the deterministic Orchestrator](docs/assets/figures/fig_agents_orchestrator.svg)](docs/11_methods/AGENTS.md)

### News Agent

Processes financial news information, identifies relevant topics, groups related stories and reports source coverage
and information-quality limitations.

[![News Agent: status and the two analyses side by side](docs/assets/screenshots/r1/FAIRLab_R1.0_03-02_news_agent_identity_deterministic_and_llm_analysis.jpg)](docs/12_showcase/NEWS_AGENT.md)

*News Agent: deterministic and LLM-based analysis side by side (Owner view).*

### Market Sentiment Agent

Combines the outputs of the three sentiment classification methodologies, compares their distributions and agreement,
and incorporates complementary sentiment context.

[![Market Sentiment Agent for Methods A, B and C](docs/assets/screenshots/r1/FAIRLab_R1.0_04-02_market_sentiment_methods_abc_distributions_agreement.jpg)](docs/12_showcase/MARKET_SENTIMENT_AGENT.md)

*Market Sentiment Agent: distributions and agreement of Methods A, B and C.*

### Macro Agent

Analyses official macroeconomic information, monetary policy communications and scheduled economic events.

[![Macro Agent: policy tone from official texts](docs/assets/screenshots/r1/FAIRLab_R1.0_05-02_macro_release_list_detailed_evidence_uncertainty.jpg)](docs/12_showcase/MACRO_AGENT.md)

*Macro Agent: release markers, detailed evidence and heuristic confidence.*

### Market Analyst Agent

Performs deterministic technical market analysis using closed market candles, multiple timeframes, trend, momentum,
volatility, market structure, support and resistance.

[![Market Analyst Agent: technical assessment](docs/assets/screenshots/r1/FAIRLab_R1.0_06-04_market_analyst_liquidity_multitimeframe_atr_adx_findings.jpg)](docs/12_showcase/MARKET_ANALYST_AGENT.md)

*Market Analyst Agent: multi-timeframe assessment, OHLCV-derived liquidity, ATR and ADX.*

### Central AI Orchestrator

Coordinates the specialist agents, constructs a shared evidence package and integrates their findings according to
documented deterministic rules.

[![Central AI Orchestrator: fixed-rule assessment (left) and LLM-based assessment (docs/assets/screenshots/r1/FAIRLab_R1.0_02-01_orchestrator_integrated_assessment.jpg)](docs/12_showcase/ORCHESTRATOR.md)

*Central AI Orchestrator: deterministic integrated assessment (left) and the explanatory LLM-based assessment (right, Owner only).*

Optional LLM-assisted assessments complement deterministic analytical evidence without replacing its calculation logic
or decision authority. Their availability depends on the authorised execution environment and applicable data
governance policies.

> **FAIRLab Release 1.0 (R1.0).** The application runs in two environments built from one common source (commit `2abed49`): the private DEV environment and the Academic PROD environment behind the operational [FAIRLab Research Portal](https://fairlab.georgottowagner.com), with authenticated access. Their data, accounts, configuration and stored analyses are kept separate. The Central AI Orchestrator's decision authority is deterministic (D-194). An LLM assessment is started by hand by the Owner only, through an isolated Owner AI Worker; it explains and never decides. The Academic Evaluator never uses the Owner's private AI resources, and Bring Your Own AI is switched off. Details: [agents](docs/11_methods/AGENTS.md), [system architecture](docs/03_architecture/SYSTEM_ARCHITECTURE.md), [release status](docs/14_governance/RELEASE_AND_STATUS.md).

The functional implementation of this architecture establishes the engineering foundation for future scientific
evaluation of multi-agent analytical effectiveness.

## Scientific research programme

Release 1.0 comprises two official experiments and two supplementary investigations.

| Study | Content | Results |
|---|---|---|
| **EXP-01** — Comparative financial sentiment classification | Evaluation of the three AI methodologies against independently human-labelled financial news | [EXP-01](docs/05_results/EXP-01_RESULTS.md) |
| **EXP-02** — Financial news and market reaction | Descriptive investigation of the relationship between financial sentiment classes and subsequent BTC/USDT returns, direction, volume and volatility | [EXP-02](docs/05_results/EXP-02_RESULTS.md) |
| **EXT-01** — Pre-event and post-event market behaviour | Supplementary investigation of market behaviour surrounding the first observation of financial news | [EXT-01](docs/05_results/EXT-01_RESULTS.md) |
| **EXT-02** — Historical technical market context | Six illustrative case studies examining the relationship between news sentiment and historical multi-timeframe technical market conditions | [EXT-02](docs/05_results/EXT-02_RESULTS.md) |

EXP-01 and EXP-02 are published interactively in the Academic Evaluator application. EXT-01 and EXT-02 were executed and
independently verified; as supplementary research they are documented here, and their detailed results are not
published in the Evaluator application. The whole research pipeline is described in the
[end-to-end research and ML pipeline](docs/11_methods/END_TO_END_PIPELINE.md).

The research explicitly distinguishes classification performance from market informational value and does not claim
causal relationships, predictive effectiveness or trading profitability.

The experiments run in the AI Research Lab of the application:

[![AI Research Lab: official benchmark of Methods A, B and C on SEntFiN E1](docs/assets/screenshots/r1/FAIRLab_R1.0_07-08_benchmark_exp01_e1_performance.jpg)](docs/12_showcase/AI_RESEARCH_LAB.md)

*AI Research Lab: official EXP-01 benchmark of Methods A, B and C on SEntFiN E1.*

Method: [research methodology](docs/04_methodology/RESEARCH_METHODOLOGY.md),
[data dictionary](docs/04_methodology/DATA_DICTIONARY.md), [statistics](docs/04_methodology/STATISTICS.md).

## Scientific findings and research implications

The comparative evaluation demonstrates that the choice of sentiment classification methodology substantially
influences how financial information is interpreted.

FinBERT achieved the highest aggregate classification performance on the investigated human-labelled financial news
benchmark. However, improved linguistic sentiment classification did not establish a consistently stronger
relationship with subsequent cryptocurrency market movements.

The historical technical-context investigations further illustrate that different analytical dimensions can produce
conflicting findings.

These results motivate further research into context-aware, multi-dimensional and auditable financial intelligence
architectures.

### Findings

| Question | Finding |
|---|---|
| **RQ1** Classification | FinBERT agreed most often with human labels on 7,795 headlines: accuracy 73.1 %, against 54.3 % (rules) and 49.6 % (TF-IDF). The rule engine was better on negative precision and neutral recall |
| **RQ2** Market reaction | **No robust, consistent link** between tone and the later BTC/USDT direction was established (274 events) |
| **RQ3** Difference between methods | The methods labelled Bitcoin headlines very differently (Fleiss' κ 0.106). No method had a stable advantage |
| **RQ4** Limits | One asset, two months, no human-labelled Bitcoin headlines, 15-minute time grid, small groups, one omitted sensitivity view |

Negative and inconclusive findings count as much as positive ones. Nothing here is investment advice.

![Classification performance](docs/assets/figures/fig_exp01_performance.svg)

*EXP-01, official Tables 1 and 2.*

![Direction agreement](docs/assets/figures/fig_exp02_agreement.svg)

*EXP-02, official Table 8. Descriptive, no test.*

More: [cross-experiment synthesis](docs/05_results/CROSS_EXPERIMENT_SYNTHESIS.md),
[claims and evidence](docs/05_results/CLAIMS_AND_EVIDENCE_MATRIX.md), [all figures](docs/05_results/FIGURES.md),
[scientific limitations](docs/07_limitations/SCIENTIFIC_LIMITATIONS.md).

## Systems and software engineering

FAIRLab follows a structured engineering approach, integrating:

- Requirements Engineering and requirements traceability.
- Modular system and software architecture.
- Multi-agent orchestration.
- Web-based graphical user interface and REST API.
- Dedicated Machine Learning inference service.
- Multi-provider information acquisition.
- Persistent analytical results and execution provenance.
- Role-based access control and authentication.
- Data governance and source eligibility policies.
- Protected scientific evidence and reproducibility mechanisms.
- One common application source for the DEV and Academic PROD environments, with isolated data, accounts and configuration.

![Architecture](docs/03_architecture/diagrams/uml_component_overview.svg)

*Component overview. More: [requirements](docs/02_requirements/REQUIREMENTS_ENGINEERING.md),
[use cases](docs/02_requirements/USE_CASES.md), [system architecture](docs/03_architecture/SYSTEM_ARCHITECTURE.md),
[software architecture](docs/03_architecture/SOFTWARE_ARCHITECTURE.md), [diagrams](docs/03_architecture/DIAGRAMS.md).*

The engineering documentation distinguishes newly developed FAIRLab components, components reused from the author's
earlier private work, open-source-derived elements and third-party technologies.

| Part | Origin |
|---|---|
| Study, experiments, agents in their R1 form, Orchestrator rules, Research Lab | Developed in this project |
| Rule-based engine (Method A), technical analysis, base of news and orchestration | Reused from the author's prior work, unchanged where stated ([provenance](docs/03_architecture/SOFTWARE_ARCHITECTURE.md#8-reuse-fintechadvisor-prior-work-third-party-components-and-fairlab-specific-work)) |
| Parts of the orchestration base | Derived from TradingAgents (Apache-2.0) |
| FinBERT, scikit-learn, PyTorch, datasets | Third parties, see [References](docs/10_references/REFERENCES.md) |

## Responsible AI and scientific integrity

FAIRLab places particular emphasis on transparency, reproducibility, controlled AI execution and the separation of
live analytical activity from protected scientific evidence.

Official experiments operate on frozen research inputs and documented protocols. Results are preserved with integrity
fingerprints and differentiated verification statuses.

Methodological limitations, negative findings and protocol deviations are documented explicitly.

FAIRLab is an academic research prototype intended for research and education. It is not a trading system and does
not provide investment advice.

More: [verification and validation](docs/06_verification/VERIFICATION_AND_VALIDATION.md),
[reproducibility and traceability](docs/08_reproducibility/REPRODUCIBILITY_AND_TRACEABILITY.md),
[scientific limitations](docs/07_limitations/SCIENTIFIC_LIMITATIONS.md).

## Academic context and research continuity

FAIRLab Release 1.0 was developed within the M.Sc. Applied Artificial Intelligence programme at IU International
University of Applied Sciences, as part of the AI in FinTech research project on unstructured financial data.

The project brings together competencies in artificial intelligence, machine learning, deep learning, financial
technology, scientific experimentation, requirements engineering and software architecture.

Release 1.0 establishes the scientific and engineering baseline for FAIRLab R2 and subsequent Master's thesis research
into adaptive, regime-aware and auditable multi-agent intelligence architectures for digital asset markets.
More: [future research](docs/15_future/FUTURE_RESEARCH.md).

### Author and principal researcher

**Dr.-Ing. Georg-Otto Wagner**

Systems & Software Requirements Engineering | Applied Artificial Intelligence | FinTech | Financial Market Intelligence

## Documentation

| Topic | Document |
|---|---|
| Research questions | [01](docs/01_research/RESEARCH_OBJECTIVES_AND_QUESTIONS.md) |
| Requirements | [02](docs/02_requirements/REQUIREMENTS_ENGINEERING.md) |
| Architecture | [System](docs/03_architecture/SYSTEM_ARCHITECTURE.md), [software](docs/03_architecture/SOFTWARE_ARCHITECTURE.md), [diagrams](docs/03_architecture/DIAGRAMS.md) |
| Methodology | [04](docs/04_methodology/RESEARCH_METHODOLOGY.md) |
| Data and statistics | [Data dictionary](docs/04_methodology/DATA_DICTIONARY.md), [formulas](docs/04_methodology/STATISTICS.md) |
| Use cases | [02](docs/02_requirements/USE_CASES.md) |
| User guide | [12](docs/12_showcase/USER_GUIDE.md) |
| AI methods | [11](docs/11_methods/README.md), [end-to-end pipeline](docs/11_methods/END_TO_END_PIPELINE.md) |
| Results | [EXP-01](docs/05_results/EXP-01_RESULTS.md), [EXP-02](docs/05_results/EXP-02_RESULTS.md), [EXT-01](docs/05_results/EXT-01_RESULTS.md), [EXT-02](docs/05_results/EXT-02_RESULTS.md), [figures](docs/05_results/FIGURES.md) |
| Verification | [06](docs/06_verification/VERIFICATION_AND_VALIDATION.md), [reproducibility](docs/08_reproducibility/REPRODUCIBILITY_AND_TRACEABILITY.md) |
| Limitations | [07](docs/07_limitations/SCIENTIFIC_LIMITATIONS.md) |
| Showcase | [12](docs/12_showcase/README.md) |
| Business potential | [13](docs/13_business/BUSINESS_POTENTIAL.md) |
| Future research | [15](docs/15_future/FUTURE_RESEARCH.md) |
| References | [10](docs/10_references/REFERENCES.md) |
| Status, scope and rights | [Release](docs/14_governance/RELEASE_AND_STATUS.md), [scope](docs/14_governance/SCOPE_AND_IP.md), [source keys](docs/14_governance/SOURCE_KEYS.md) |

## Project resources

- FAIRLab Research Portal: https://fairlab.georgottowagner.com (operational; authenticated application access)
- FAIRLab Academic Documentation: https://github.com/DrGeorgOttoWagner/FAIRLab-Academic

This repository provides the scientific and engineering documentation of FAIRLab Release 1.0, including research
methodology, experimental results, architectural diagrams, application screenshots and verification evidence.

**Source code** is not here. It stays in a separate, permanently private repository.

**Author and citation:** see `CITATION.cff`. **Rights:** all rights reserved
until the Owner chooses a licence.

Build the website locally: see `BUILD.md`.
