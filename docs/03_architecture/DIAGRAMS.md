# Architecture diagrams

Own illustrations. Academic PROD is operational with FAIRLab Release 1.0 (commit `2abed49`); DEV runs the same commit. On Academic PROD, LLM-based assessments are Owner only and run through the isolated Owner AI Worker; they are never available to the Academic Evaluator.

## Simplified views

[![News acquisition and sentiment classification.](../assets/figures/fig_acquisition_flow.svg)](../assets/figures/fig_acquisition_flow.svg)

[Open full size (SVG)](../assets/figures/fig_acquisition_flow.svg)

*News acquisition and sentiment classification. Source: own illustration.*

[![Four agents and the deterministic Central AI Orchestrator.](../assets/figures/fig_agents_orchestrator.svg)](../assets/figures/fig_agents_orchestrator.svg)

[Open full size (SVG)](../assets/figures/fig_agents_orchestrator.svg)

*Four agents and the deterministic Central AI Orchestrator. Source: own illustration.*

## Detailed UML views

### System architecture, overview; reused prior-work components are marked

[![System architecture, overview; reused prior-work components are marked](diagrams/uml_component_overview.svg)](diagrams/uml_component_overview.svg)

[Open full size (SVG)](diagrams/uml_component_overview.svg)

### Detailed component diagram

[![Detailed component diagram](diagrams/uml_component.svg)](diagrams/uml_component.svg)

[Open full size (SVG)](diagrams/uml_component.svg)

### System context

[![System context](diagrams/system_context.svg)](diagrams/system_context.svg)

[Open full size (SVG)](diagrams/system_context.svg)

### Use cases and roles (R1 roles; the Academic User role is defined but not used in the evaluation instance, and not shown)

[![Use cases and roles (R1 roles; the Academic User role is defined but not used in the evaluation instance, and not shown)](diagrams/uml_use_case.svg)](diagrams/uml_use_case.svg)

[Open full size (SVG)](diagrams/uml_use_case.svg)

### Activity: news acquisition and sentiment processing

[![Activity: news acquisition and sentiment processing](diagrams/uml_activity_acquisition.svg)](diagrams/uml_activity_acquisition.svg)

[Open full size (SVG)](diagrams/uml_activity_acquisition.svg)

### Sequence: team run with optional LLM assessments

[![Sequence: team run with optional LLM assessments](diagrams/uml_sequence_orchestration.svg)](diagrams/uml_sequence_orchestration.svg)

[Open full size (SVG)](diagrams/uml_sequence_orchestration.svg)

### Deployment overview: DEV and Academic PROD (Release 1.0)

[![Deployment overview: DEV and Academic PROD (Release 1.0)](diagrams/uml_deployment_overview.svg)](diagrams/uml_deployment_overview.svg)

[Open full size (SVG)](diagrams/uml_deployment_overview.svg)

### Detailed deployment diagram

[![Detailed deployment diagram](diagrams/uml_deployment.svg)](diagrams/uml_deployment.svg)

[Open full size (SVG)](diagrams/uml_deployment.svg)

### CRISP-DM process, based on Shearer (2000)

[![CRISP-DM process, based on Shearer (2000)](diagrams/fig2_crispdm.svg)](diagrams/fig2_crispdm.svg)

[Open full size (SVG)](diagrams/fig2_crispdm.svg)
