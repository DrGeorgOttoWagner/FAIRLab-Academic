# Use cases and scenarios

[![UML use cases](../03_architecture/diagrams/uml_use_case.svg)](../03_architecture/diagrams/uml_use_case.svg)

[Open full size (SVG)](../03_architecture/diagrams/uml_use_case.svg)

*UML use cases of FAIRLab R1. Own illustration. The planned Academic User role is not shown.*

| Scenario | Who | Steps | Result | Checked by |
|---|---|---|---|---|
| Read the market picture | Researcher | Open Overview, choose a timeframe | Chart and current assessments | Acceptance test |
| Run the team | Owner, Researcher | Choose timeframe, run all agents | Stored result that cannot be changed | Acceptance test |
| Compare rules and LLM | Owner | Set a component to LLM-based, run by hand | Two results side by side | Acceptance test with real runs |
| Inspect a benchmark | Researcher | AI Research Lab, Benchmark | Values with intervals | Acceptance test |
| Inspect an event | Researcher | Market Reaction, choose an event | Reaction in five windows | Acceptance test |
| Present to an examiner | Owner | Academic Presentation | Methodology; results only after approval | Evaluator test |
| Decide what may leave the system | Owner | Administration, data classes | Recorded decision | Server tests; last re-check open |

## Requirements and how they were checked

| Id | Requirement | Realised by | Status |
|---|---|---|---|
| F1 | News from independent providers, with source and time | News acquisition | Acceptance test |
| F2 | Three methods classify every eligible headline | Classification service | Acceptance test, official run |
| F3 | Four analyses and one integrated assessment | Agents, Orchestrator | Acceptance test |
| F4 | Fixed-rule and optional LLM analysis side by side | Orchestrator, LLM layer | Acceptance test with real runs |
| F5 | Experiment exactly as in the protocol | Research subsystem | **Met with one documented deviation** (protocol §8.6) |
| F6 | Results with their limits | AI Research Lab, Market Reaction | Acceptance test |
| N1 | Reproducibility | Research subsystem | Differs by table: V-S10, V-R2, V-0 |
| N2 | Provenance | All views | Acceptance test |
| N3 | Time correctness | Market data, research subsystem | Mutation and leakage tests |
| N4 | Data governance | Data governance | Acceptance test |
| N5 | Security | Authentication and roles | Server permission tests |
| N6 | Academic evaluation | Academic Presentation | Evaluator test |

**Not claimed:** complete traceability of every detailed requirement. The [requirements document](REQUIREMENTS_ENGINEERING.md) marks what is open.

**Later requirements.** The academic portal (Academic User role, optional own key) came afterwards. It is separate from this list and not yet qualified.
