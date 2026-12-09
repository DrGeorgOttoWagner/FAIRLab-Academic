# News Agent

[![News Agent: identity and status, deterministic and LLM-based analysis](../assets/screenshots/r1/FAIRLab_R1.0_03-02_news_agent_identity_deterministic_and_llm_analysis.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_03-02_news_agent_identity_deterministic_and_llm_analysis.jpg)

*News Agent: identity and status, deterministic analysis (left) and LLM-based analysis (right). Owner view. Screenshot on Academic PROD, FAIRLab Release 1.0 (`2abed49`), 2026-12-09. Shown in full, unedited.*

**What you see**

- Status, execution mode, timeframe and shown result (latest team run or latest individual run); **Run agent now**
- Left: counts and categories (134 stories from 200 items); no impact judgement
- Right: an older LLM-based reading of one official SEC press item from a manual Owner run; not comparable with the deterministic baseline, no decision authority
- Below: the chart with live news or the historical research dataset

[![News Agent: chart with the historical dataset events](../assets/screenshots/r1/FAIRLab_R1.0_03-04_news_agent_chart_historical_dataset_events.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_03-04_news_agent_chart_historical_dataset_events.jpg)

*Chart with the 274 events of the FAIRLab BTC News Dataset; marker colour is the expected market impact of the rule model. Owner view.*

[![News Agent: detail dialog of a dataset event](../assets/screenshots/r1/FAIRLab_R1.0_03-05_news_agent_dataset_event_detail_dialog.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_03-05_news_agent_dataset_event_detail_dialog.jpg)

*Detail dialog of one dataset event: first-observed time, rights basis, sentiment assessment and the observed market reaction per window. Owner view.*

[![News Agent: enabled sources and scientific methodology](../assets/screenshots/r1/FAIRLab_R1.0_03-08_news_agent_sources_and_scientific_methodology.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_03-08_news_agent_sources_and_scientific_methodology.jpg)

*End of the live news table with the enabled sources, then "Scientific methodology and published evidence": methodology, agent responsibilities, evidence counts and coverage. Owner view.*

[![News Agent: published evidence and limitations](../assets/screenshots/r1/FAIRLab_R1.0_03-09_news_agent_published_evidence_and_limitations.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_03-09_news_agent_published_evidence_and_limitations.jpg)

*Categories, approved historical results, approved experimental evidence, publication status and limitations. Owner view.*

**Sources.** 23 enabled providers: 17 publisher RSS feeds; Federal Reserve, ECB, SEC and GOV.UK; Google News and GDELT. Every item names its original publisher. Not every source contributes items at every time.

**Owner and Academic Evaluator**

- Both roles use the same page: the operational analysis first, then **Scientific methodology and published evidence** (official, read-only).
- The Academic Evaluator can run this agent deterministically. The run is stored as the Evaluator's personal run, separate from other users and from the published results.
- LLM-based analysis is Owner only, started by hand through the isolated Owner AI Worker. It is never available to the Evaluator; Bring Your Own AI is switched off.

| | |
|---|---|
| Purpose | Reports what is in the news. |
| Functions | Relevance, themes, story clusters, coverage gaps; live news and the frozen research dataset on the chart. |
| Input | News metadata, calendar |
| Output | Coverage and themes |
| Known limits | Gives no market direction. Headlines are not checked for truth. Article texts are not reproduced. |

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md).
