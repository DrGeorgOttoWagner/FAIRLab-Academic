# Central AI Orchestrator

[![Central AI Orchestrator: deterministic integrated assessment (left) and LLM-based integrated assessment (right)](../assets/screenshots/r1/FAIRLab_R1.0_02-01_orchestrator_integrated_assessment.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_02-01_orchestrator_integrated_assessment.jpg)

*Central AI Orchestrator: deterministic integrated assessment (left) and LLM-based integrated assessment (right). Owner view. Screenshot on Academic PROD, FAIRLab Release 1.0 (`2abed49`), 2026-12-09. Shown in full, unedited.*

**What you see**

- Mode: automatic (scheduled and event-driven); triggers: hourly schedule, major research-target news, scheduled high-impact macro releases, manual start
- Timeframe of the next run and **Run all agents**
- Left: the deterministic integrated assessment (here Neutral, technical); it decides
- Right: an LLM-based assessment from a manual Owner run; it disagrees with the deterministic result and has no decision authority
- Below: the chart with the team assessments

**Decision authority (D-194)**

- The integrated assessment and its direction are deterministic: fixed, versioned rules (directional rules D1 to D6, active on Academic PROD since 2026-12-08).
- An optional LLM assessment only explains. It never changes a deterministic output.
- LLM assessments are Owner only, started by hand, through the isolated Owner AI Worker (own credential store, signed and non-replayable requests, budgets, own log). Scheduled and event-driven runs never use it.
- Runs recorded before the policy keep their original state ("abstained, policy pending").

**Owner and Academic Evaluator**

- Both roles use the same page: the operational analysis first, then the approved research evidence and the methodology.
- The Academic Evaluator can start its own deterministic team runs. They are stored as the Evaluator's personal runs, separate from other users and from the published results.
- The Evaluator never uses the Owner's private AI resources; Bring Your Own AI is switched off.

[![Central AI Orchestrator: chart and the four agent cards](../assets/screenshots/r1/FAIRLab_R1.0_02-02_orchestrator_chart_agent_cards.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_02-02_orchestrator_chart_agent_cards.jpg)

*Chart and the four agent cards of the latest team run: status, confidence, execution mode, timeframe, short result. Owner view.*

[![Central AI Orchestrator: Agent Activity Center for the latest run](../assets/screenshots/r1/FAIRLab_R1.0_02-03_orchestrator_activity_center_latest_run.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_02-03_orchestrator_activity_center_latest_run.jpg)

*Agent Activity Center for the latest run: duration per agent, execution timeline and agent detail. Owner view.*

[![Central AI Orchestrator: detailed result of the Market Analyst Agent](../assets/screenshots/r1/FAIRLab_R1.0_02-07_orchestrator_detailed_result_market_analyst.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_02-07_orchestrator_detailed_result_market_analyst.jpg)

*AI Orchestration Results: per-agent data sources and coverage, with the Market Analyst detail opened. The Owner view also shows the sharing status for academic evaluators.*

[![Central AI Orchestrator: historical event-driven run on 1H](../assets/screenshots/r1/FAIRLab_R1.0_02-08_orchestrator_historical_run_event_driven_1h.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_02-08_orchestrator_historical_run_event_driven_1h.jpg)

*An earlier run chosen in the Activity Center: event-driven team run on 1H after major research-target news. All agents ran deterministically; the LLM step shows "Deterministic fallback". Owner view.*

[![Central AI Orchestrator: run history, approved historical results and methodology](../assets/screenshots/r1/FAIRLab_R1.0_02-09_orchestrator_approved_research_evidence_methodology.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_02-09_orchestrator_approved_research_evidence_methodology.jpg)

*Run history, approved historical results (EXP-01 and EXP-02 official; EXT-01 and EXT-02 supplementary) and how the AI Orchestration works. Owner view; EXT detailed results are not published in the Academic Evaluator application.*

| | |
|---|---|
| Purpose | Combines the four reports. |
| Functions | Fixed rule table D1 to D6; explicit abstention; optional LLM explanation beside it; activity center; run history. |
| Input | Four reports |
| Output | Integrated assessment |
| Known limits | Not a validated prediction. No majority voting and no combined score; news impact and news sentiment read the same news and count as one cluster. |

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md), [Agents](../11_methods/AGENTS.md).
