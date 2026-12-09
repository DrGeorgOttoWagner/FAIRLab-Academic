# Use cases and scenarios

[![UML use cases](../03_architecture/diagrams/uml_use_case.svg)](../03_architecture/diagrams/uml_use_case.svg)

[Open full size (SVG)](../03_architecture/diagrams/uml_use_case.svg)

*UML use cases of FAIRLab R1. Own illustration. The Academic User role (`ACADEMIC_USER`) is defined in the common role model but not used in the Academic PROD evaluation instance; it is not shown.*

| Scenario | Who | Steps | Result | Checked by |
|---|---|---|---|---|
| Read the market picture | Researcher | Open Overview, choose a timeframe | Chart and current assessments | Acceptance test |
| Run the team | Owner, Researcher | Choose timeframe, run all agents | Stored result that cannot be changed | Acceptance test |
| Compare rules and LLM | Owner | Set a component to LLM-based, run by hand | Two results side by side | Acceptance test with real runs |
| Inspect a benchmark | Researcher | AI Research Lab, Benchmark | Values with intervals | Acceptance test |
| Inspect an event | Researcher | Market Reaction, choose an event | Reaction in five windows | Acceptance test |
| Present to an examiner | Owner | Academic Presentation | Methodology; results only after approval | Evaluator test |
| Sign in and get oriented | Academic Evaluator | Sign in through the FAIRLab Research Portal; read the welcome and onboarding dialog | Scope of the role explained | Independent Evaluator acceptance |
| Run own analyses | Academic Evaluator | Choose a timeframe, run an agent or the team | Deterministic result stored as the Evaluator's own personal run, kept apart from other users and from the published results; no LLM-based analysis | Result-isolation qualification; independent Evaluator acceptance |
| Review published research | Academic Evaluator | AI Research Lab, EXP-01 and EXP-02 | Published results with their limits; EXT-01 and EXT-02 not published in the application | Independent Evaluator acceptance |
| Classify own text | Academic Evaluator | Sentiment Intelligence, "Classify your own headline" | NLP/ML/DL labels for the entered text; an illustration, never scientific evidence | Independent Evaluator acceptance |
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
| N6 | Academic evaluation | Academic Presentation, Academic Evaluator role, publication approvals | Evaluator test; Release 1.0 qualification and independent Evaluator acceptance (GO within the tested scope) |

**Not claimed:** complete traceability of every detailed requirement. The [requirements document](REQUIREMENTS_ENGINEERING.md) marks what is open.

**Later requirements.** Academic PROD access through the FAIRLab Research Portal, the interactive Academic Evaluator role, the deterministic orchestration policy (D-194), the isolated Owner AI Worker, the academic activity record and the publication policy came afterwards. They are listed in [§3.10 of the requirements](REQUIREMENTS_ENGINEERING.md#310-requirements-from-r1-governance-decisions) and qualified in Release 1.0 ([V&V §8](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance)). Bring Your Own AI is implemented but switched off: not authorised for R1.0 and not tested in the independent acceptance.
