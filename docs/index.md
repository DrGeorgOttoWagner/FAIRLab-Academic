---
hide: [navigation]
---

<div class="hero" markdown>

# FAIR<span class="g">Lab</span>

**Financial AI Research Laboratory**

From unstructured information to structured financial intelligence.

Artificial Intelligence · FinTech · Digital Asset Markets · Systems & Software Engineering

[See the application](12_showcase/README.md){ .md-button .md-button--primary } [See the results](05_results/FIGURES.md){ .md-button }

</div>

[![FAIRLab Overview](assets/screenshots/overview.png)](12_showcase/OVERVIEW.md)

*FAIRLab Overview with the BTC/USDT chart and the analysis markers.*

!!! note "Preview pictures"
    Genuine screenshots from the rehearsal build `7a0a7ab-plus-e680ad9-llm`, not the accepted release. They will be replaced after the final release is accepted.

## About FAIRLab

FAIRLab is an integrated financial artificial intelligence research platform developed to investigate the relationship between unstructured financial information, artificial intelligence methodologies and financial market behaviour.

Modern financial markets generate vast amounts of heterogeneous information through financial news, economic announcements, market sentiment indicators and continuously evolving market data. The challenge is not simply to collect this information, but to transform it into structured, interpretable and scientifically verifiable analytical evidence.

FAIRLab was conceived as a research environment in which different artificial intelligence technologies can be applied, compared and evaluated within a common, transparent and reproducible methodological framework.

The platform combines Natural Language Processing (NLP), Machine Learning (ML), Deep Learning (DL), optional Large Language Model (LLM) assessments, deterministic technical analysis and multi-agent orchestration.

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

## Motivation and research vision

Financial sentiment analysis is frequently associated with the expectation that positive or negative news can explain or anticipate subsequent market movements. However, the linguistic sentiment of financial information, its expected market impact and the actual observed market reaction represent three fundamentally different analytical constructs.

Furthermore, different AI methodologies may produce substantially different interpretations of the same financial information.

FAIRLab addresses these challenges through a comparative and evidence-oriented research approach that explicitly considers:

- Classification quality and methodological differences.
- Information availability and temporal correctness.
- Market reaction before and after the first observation of financial news.
- Technical market context across multiple timeframes.
- Data provenance, methodological limitations and uncertainty.

Release 1 focuses on BTC/USDT as a single-market research case study, establishing a foundation for subsequent research into more comprehensive financial intelligence architectures.

[![Research framework](assets/figures/fig_research_framework.svg)](assets/figures/fig_research_framework.svg)

[Open full size (SVG)](assets/figures/fig_research_framework.svg) · [Research objectives and questions](01_research/RESEARCH_OBJECTIVES_AND_QUESTIONS.md)

## From scientific research to a functional application

FAIRLab is not merely an experimental notebook or a collection of independently executed machine learning models.

It is a functional web-based research application integrating information acquisition, data processing, persistent sentiment classification, market analysis, specialist analytical agents, controlled experimentation and interactive result visualisation.

Its development combines scientific research with a requirements-driven Systems and Software Engineering approach, covering stakeholder needs, functional and non-functional requirements, system architecture, software architecture, implementation, integration, verification and validation.

The platform provides researchers with an environment in which analytical methods and their results can be inspected systematically, rather than accepted as unexplained outputs of a black-box AI system.

The Overview at the top of this page is the application's starting point: the BTC/USDT chart on the selected timeframe, with the analysis markers of the agents. A step-by-step tour is in the [illustrated user guide](12_showcase/USER_GUIDE.md).

## Integrated artificial intelligence technologies

FAIRLab implements three complementary sentiment classification paradigms:

### Method A — Deterministic rule-based NLP

A lexicon-based financial sentiment engine employing deterministic scoring and classification rules. Linguistic sentiment and Expected Market Impact are maintained as separate analytical constructs. [Method A](11_methods/METHOD_A.md)

### Method B — Classical machine learning

A supervised sentiment classification model combining TF-IDF text representations with logistic regression, trained on the Financial PhraseBank dataset and frozen before the official evaluation. [Method B](11_methods/METHOD_B.md)

### Method C — Deep learning and transformers

The pretrained FinBERT transformer provides contextual financial sentiment classification. Its performance is evaluated without additional fine-tuning within this project. [Method C](11_methods/METHOD_C.md)

These three methods operate within a shared analytical framework, enabling direct comparisons of classification performance, agreement, disagreement and relationships with observed market behaviour.

[![How the three methods process a headline](assets/figures/fig_methods_processing.svg)](assets/figures/fig_methods_processing.svg)

[Open full size (SVG)](assets/figures/fig_methods_processing.svg) · [AI methods](11_methods/README.md)

## Multi-agent financial intelligence architecture

FAIRLab integrates four specialist analytical agents, coordinated by a Central AI Orchestrator.

[![Four agents and the deterministic Orchestrator](assets/figures/fig_agents_orchestrator.svg)](assets/figures/fig_agents_orchestrator.svg)

[Open full size (SVG)](assets/figures/fig_agents_orchestrator.svg) · [Agents and Orchestrator](11_methods/AGENTS.md)

### News Agent

Processes financial news information, identifies relevant topics, groups related stories and reports source coverage and information-quality limitations.

[![News Agent: status and the two analyses side by side](assets/screenshots/news_agent.png)](12_showcase/NEWS_AGENT.md)

*News Agent: status and the two analyses side by side.*

### Market Sentiment Agent

Combines the outputs of the three sentiment classification methodologies, compares their distributions and agreement, and incorporates complementary sentiment context.

[![Market Sentiment Agent for Methods A, B and C](assets/screenshots/market_sentiment_agent.png)](12_showcase/MARKET_SENTIMENT_AGENT.md)

*Market Sentiment Agent for Methods A, B and C.*

### Macro Agent

Analyses official macroeconomic information, monetary policy communications and scheduled economic events.

[![Macro Agent: policy tone from official texts](assets/screenshots/macro_agent.png)](12_showcase/MACRO_AGENT.md)

*Macro Agent: policy tone from official texts.*

### Market Analyst Agent

Performs deterministic technical market analysis using closed market candles, multiple timeframes, trend, momentum, volatility, market structure, support and resistance.

[![Market Analyst Agent: technical assessment](assets/screenshots/market_analyst_agent.png)](12_showcase/MARKET_ANALYST_AGENT.md)

*Market Analyst Agent: technical assessment.*

### Central AI Orchestrator

Coordinates the specialist agents, constructs a shared evidence package and integrates their findings according to documented deterministic rules.

[![Central AI Orchestrator: fixed-rule assessment (left) and LLM-based assessment (right)](assets/screenshots/orchestrator.png)](12_showcase/ORCHESTRATOR.md)

*Central AI Orchestrator: fixed-rule assessment (left) and LLM-based assessment (right).*

Optional LLM-assisted assessments complement deterministic analytical evidence without replacing its calculation logic or decision authority. Their availability depends on the authorised execution environment and applicable data governance policies.

!!! info "Qualified Release 1 configuration"
    Release 1 runs in the private DEV environment (candidate `a9b88f0`; final verification and Owner acceptance open). There, an LLM assessment is started by hand by the owner account only, sees only released data, has no decision authority and changes nothing; scheduled and event-driven runs never use a model. The Academic PROD environment is planned and not deployed; no LLM configuration for it is qualified yet. Details: [agents](11_methods/AGENTS.md), [system architecture](03_architecture/SYSTEM_ARCHITECTURE.md), [release status](14_governance/RELEASE_AND_STATUS.md).

The functional implementation of this architecture establishes the engineering foundation for future scientific evaluation of multi-agent analytical effectiveness.

## Scientific research programme

Release 1 comprises two official experiments and two supplementary investigations.

| Study | Content | Results |
|---|---|---|
| **EXP-01** — Comparative financial sentiment classification | Evaluation of the three AI methodologies against independently human-labelled financial news | [EXP-01](05_results/EXP-01_RESULTS.md) |
| **EXP-02** — Financial news and market reaction | Descriptive investigation of the relationship between financial sentiment classes and subsequent BTC/USDT returns, direction, volume and volatility | [EXP-02](05_results/EXP-02_RESULTS.md) |
| **EXT-01** — Pre-event and post-event market behaviour | Supplementary investigation of market behaviour surrounding the first observation of financial news | [EXT-01](05_results/EXT-01_RESULTS.md) |
| **EXT-02** — Historical technical market context | Six illustrative case studies examining the relationship between news sentiment and historical multi-timeframe technical market conditions | [EXT-02](05_results/EXT-02_RESULTS.md) |

The research explicitly distinguishes classification performance from market informational value and does not claim causal relationships, predictive effectiveness or trading profitability.

The experiments run in the AI Research Lab of the application:

[![AI Research Lab: official benchmark of Methods A, B and C on SEntFiN E1](assets/screenshots/ai_research_lab.png)](12_showcase/AI_RESEARCH_LAB.md)

*AI Research Lab: official benchmark of Methods A, B and C on SEntFiN E1.*

Method: [research methodology](04_methodology/RESEARCH_METHODOLOGY.md), [data dictionary](04_methodology/DATA_DICTIONARY.md), [statistics](04_methodology/STATISTICS.md).

## Scientific findings and research implications

The comparative evaluation demonstrates that the choice of sentiment classification methodology substantially influences how financial information is interpreted.

FinBERT achieved the highest aggregate classification performance on the investigated human-labelled financial news benchmark. However, improved linguistic sentiment classification did not establish a consistently stronger relationship with subsequent cryptocurrency market movements.

The historical technical-context investigations further illustrate that different analytical dimensions can produce conflicting findings.

These results motivate further research into context-aware, multi-dimensional and auditable financial intelligence architectures.

### Findings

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

More: [cross-experiment synthesis](05_results/CROSS_EXPERIMENT_SYNTHESIS.md), [claims and evidence](05_results/CLAIMS_AND_EVIDENCE_MATRIX.md), [all figures](05_results/FIGURES.md), [scientific limitations](07_limitations/SCIENTIFIC_LIMITATIONS.md).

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
- Separate development and academic deployment environments.

[![System architecture](03_architecture/diagrams/uml_component_overview.svg)](03_architecture/diagrams/uml_component_overview.svg)

[Open full size (SVG)](03_architecture/diagrams/uml_component_overview.svg) · [Requirements](02_requirements/REQUIREMENTS_ENGINEERING.md) · [Use cases](02_requirements/USE_CASES.md) · [System architecture](03_architecture/SYSTEM_ARCHITECTURE.md) · [Software architecture](03_architecture/SOFTWARE_ARCHITECTURE.md) · [Diagrams](03_architecture/DIAGRAMS.md)

The engineering documentation distinguishes newly developed FAIRLab components, reused components from the author's earlier FinTechAdvisor platform, open-source-derived elements and third-party technologies.

| Part | Origin |
|---|---|
| Study, experiments, agents in their R1 form, Orchestrator rules, Research Lab | Developed in this project |
| Rule-based engine (Method A), technical analysis, base of news and orchestration | Reused from FinTechAdvisor, the author's earlier work |
| Parts of the orchestration base | Derived from TradingAgents (Apache-2.0) |
| FinBERT, scikit-learn, PyTorch, datasets | Third parties, see [References](10_references/REFERENCES.md) |

The source code is in a separate, permanently private repository.

## Responsible AI and scientific integrity

FAIRLab places particular emphasis on transparency, reproducibility, controlled AI execution and the separation of live analytical activity from protected scientific evidence.

Official experiments operate on frozen research inputs and documented protocols. Results are preserved with integrity fingerprints and differentiated verification statuses.

Methodological limitations, negative findings and protocol deviations are documented explicitly.

FAIRLab is an academic research prototype intended for research and education. It is not a trading system and does not provide investment advice.

More: [verification and validation](06_verification/VERIFICATION_AND_VALIDATION.md), [reproducibility and traceability](08_reproducibility/REPRODUCIBILITY_AND_TRACEABILITY.md), [scientific limitations](07_limitations/SCIENTIFIC_LIMITATIONS.md).

## Academic context and research continuity

FAIRLab Release 1 was developed within the M.Sc. Applied Artificial Intelligence programme at IU International University of Applied Sciences, as part of the AI in FinTech research project on unstructured financial data.

The project brings together competencies in artificial intelligence, machine learning, deep learning, financial technology, scientific experimentation, requirements engineering and software architecture.

Release 1 establishes the scientific and engineering baseline for FAIRLab R2 and subsequent Master's thesis research into adaptive, regime-aware and auditable multi-agent intelligence architectures for digital asset markets. More: [future research](15_future/FUTURE_RESEARCH.md).

### Author and principal researcher

**Dr.-Ing. Georg-Otto Wagner**

Systems & Software Requirements Engineering | Applied Artificial Intelligence | FinTech | Financial Market Intelligence

## Project resources

- FAIRLab Research Portal: https://fairlab.georgottowagner.com (planned, not in operation)
- FAIRLab Academic Documentation: https://github.com/DrGeorgOttoWagner/FAIRLab-Academic

This website provides the scientific and engineering documentation of FAIRLab Release 1, including research methodology, experimental results, architectural diagrams, application screenshots and verification evidence.
