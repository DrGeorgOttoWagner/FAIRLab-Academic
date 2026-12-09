# Market Sentiment Agent

[![Market Sentiment Agent: Methods A, B and C, label distributions and agreement](../assets/screenshots/r1/FAIRLab_R1.0_04-02_market_sentiment_methods_abc_distributions_agreement.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_04-02_market_sentiment_methods_abc_distributions_agreement.jpg)

*Market Sentiment Agent: latest analysis with Methods A, B and C, label distributions and agreement. Owner view. Screenshot on Academic PROD, FAIRLab Release 1.0 (`2abed49`), 2026-12-09. Shown in full, unedited.*

**What you see**

- Fear & Greed as daily context on the chart, never plotted as a value per candle
- Main conclusion: methods disagree (2 of 3 agree); rule-based band Mixed (5.0 on 0 to 10)
- Counts per method (positive / neutral / negative) with coverage and balance; common-item population and agreement per item
- No method is preferred; scores are method-specific and uncalibrated
- Limitations, including: Method B is an exploratory-trained operational model, not an official result

[![Market Sentiment Agent: identity, deterministic and LLM-based analysis](../assets/screenshots/r1/FAIRLab_R1.0_04-01_market_sentiment_identity_deterministic_and_llm_analysis.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_04-01_market_sentiment_identity_deterministic_and_llm_analysis.jpg)

*Identity and status; deterministic analysis (Mixed) and an LLM-based analysis from a manual Owner run that disagrees with its deterministic baseline and has no decision authority. Owner view.*

[![Market Sentiment Agent: sentiment dimensions, Fear & Greed and the news-impact aggregate](../assets/screenshots/r1/FAIRLab_R1.0_04-03_market_sentiment_dimensions_fear_greed_news_impact.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_04-03_market_sentiment_dimensions_fear_greed_news_impact.jpg)

*Label distribution per method, sentiment dimensions, Crypto Fear & Greed and the live news-impact aggregate. Owner view.*

[![Market Sentiment Agent: methodology and approved aggregates](../assets/screenshots/r1/FAIRLab_R1.0_04-04_market_sentiment_methodology_approved_aggregates.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_04-04_market_sentiment_methodology_approved_aggregates.jpg)

*Scientific methodology, agent responsibilities, approved aggregate information and the EXP-01 benchmark values. Owner view.*

[![Market Sentiment Agent: published evidence and limitations](../assets/screenshots/r1/FAIRLab_R1.0_04-05_market_sentiment_published_evidence_limitations.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_04-05_market_sentiment_published_evidence_limitations.jpg)

*Approved historical results, approved experimental evidence, publication status and limitations. Owner view.*

**Two populations, two time frames**

| Figure | Population |
|---|---|
| Rule-based aggregate of the agent's analysis | Stories in the 24 h before the analysis time; syndicated copies are grouped into one story |
| Live news-impact snapshot (Market Sentiment panel) | The last 24 h up to now, computed from the 400 most recent news items of all research targets; it can count fewer items than an agent analysis |

The 400-item limit of the live snapshot is an accepted limitation of R1.0 (FA-D2); its improvement is deferred to R2.

**Owner and Academic Evaluator**

- Both roles use the same page: the operational analysis first, then **Scientific methodology and published evidence** (official, read-only).
- The Academic Evaluator can run this agent deterministically. The run is stored as the Evaluator's personal run, separate from other users and from the published results.
- LLM-based analysis is Owner only, started by hand through the isolated Owner AI Worker. It is never available to the Evaluator; Bring Your Own AI is switched off.

| | |
|---|---|
| Purpose | Compares Methods A, B and C on current news. |
| Functions | Label distributions, agreement, rule band, Fear & Greed beside it. |
| Input | Stored labels |
| Output | Distributions and agreement |
| Known limits | No method is preferred. Live results are not official evidence. Linguistic tone is not a market forecast. |

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md).
