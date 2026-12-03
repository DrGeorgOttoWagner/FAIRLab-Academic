# Central AI Orchestrator

[![Central AI Orchestrator: fixed-rule assessment (left) and LLM-based assessment (right)](../assets/screenshots/orchestrator.png)](../assets/screenshots/orchestrator.png)

*Central AI Orchestrator: fixed-rule assessment (left) and LLM-based assessment (right). Screenshot by the Owner, 2026-12-03. Preview from the rehearsal build `7a0a7ab-plus-e680ad9-llm`, not the accepted release. Shown in full, unedited.*

**What you see**

- Triggers: hourly, major news, macro releases, manual start
- Left: in this build the direction rule is off, so the Orchestrator abstains
- Right: an older LLM assessment; it has no decision authority

| | |
|---|---|
| Purpose | Combines the four reports. |
| Functions | Fixed rule table D1 to D6; explicit abstention; optional LLM finding beside it. |
| Input | Four reports |
| Output | Integrated assessment |
| Known limits | Not a validated prediction. |

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md).
