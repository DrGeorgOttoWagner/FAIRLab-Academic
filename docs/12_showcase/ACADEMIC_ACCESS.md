# Academic access

The [FAIRLab Research Portal](https://fairlab.georgottowagner.com) is operational. The application is reached through it with authenticated access only. Academic access runs on Academic PROD, FAIRLab Release 1.0 (R1.0, `2abed49`).

## Academic Evaluator

Role `ACADEMIC_EVALUATOR`: interactive access to the operational application.

| Topic | Academic Evaluator |
|---|---|
| Pages | Overview, Central AI Orchestrator and the four agent pages, in the same shared presentation as for the Owner; AI Research Lab and Market Reaction for the published results |
| Analyses | Own deterministic agent and team runs, stored as the Evaluator's personal runs, isolated from other users and from the published scientific results |
| Own texts | NLP / ML / DL inference with Methods A, B and C ("Classify your own headline"); operational models, nothing stored |
| Research results | The published results EXP-01 and EXP-02 |
| LLM-based analysis | None: the Owner's private AI is never available; Bring Your Own AI is switched off |
| Administration and governance | No access |
| Headlines | Headlines, sources and links under the providers' terms; article texts are not reproduced |

A welcome and onboarding dialog explains this scope. The Owner may access the Evaluator's analyses for authorised academic governance and evaluation documentation.

## Publication policy

- EXP-01 and EXP-02 are published interactively in the Academic Evaluator application, based on publication approvals on the official experiment records.
- EXT-01 and EXT-02 were executed and independently verified. They are supplementary research, documented separately here ([EXT-01](../05_results/EXT-01_RESULTS.md), [EXT-02](../05_results/EXT-02_RESULTS.md)). Their detailed results are not published in the Evaluator application; the Owner retains authorised access.
- Live agent runs and live classifications are operational analyses, never official results.

## Academic activity record

- Append-only record of the Academic Evaluator's activity, separate from the security audit log.
- Holds no secrets, no entered texts and no IP addresses.
- Only the Owner can view it.
- Deleted manually, at the latest 12 months after the evaluation.
- Automatic page-refresh entries are recorded; they are not manual Evaluator actions.

## AI resources

- **Owner AI Worker.** The Owner's private AI resources are used on Academic PROD only through an isolated Owner AI Worker: a separate container with its own credential store, signed and non-replayable requests, budgets and its own log. Only manual runs started by the Owner use it; scheduled and event-driven runs never do.
- **Academic Evaluator.** Never uses the Owner's private AI resources.
- **Bring Your Own AI.** Implemented but switched off: not authorised for R1.0 and not tested in the independent acceptance.

## Other roles

| Role | Status |
|---|---|
| Owner | Full access, including LLM-based analysis through the Owner AI Worker and administration |
| Academic User | Role defined; not used in the evaluation instance |

DEV and Academic PROD share one source and one role model. Their accounts, data and settings are separate and never synchronised.

**Read more:** [User guide](USER_GUIDE.md), [Administration and AI governance](ADMINISTRATION.md), [Release and status](../14_governance/RELEASE_AND_STATUS.md).
