# Administration and AI governance

!!! note "No picture, and why"
    Administration needs the Owner's sign-in, and most of its views show accounts, settings or system operations. It is outside the scope of the R1.0 screenshot package.

| | |
|---|---|
| Purpose | Controls users, providers, modes and data release. |
| Functions | Roles, two-factor sign-in, audit log, data classes, academic activity record (Owner only). |
| Input | Owner decisions |
| Output | Permissions |
| Known limits | Only publication-safe views will be shown. |

**Academic activity record.** An append-only record of the Academic Evaluator's activity, separate from the security audit log.

- It holds no secrets, no entered texts and no IP addresses.
- Only the Owner can view it.
- It is deleted manually, at the latest 12 months after the evaluation.
- Automatic page-refresh entries are recorded; they are not manual Evaluator actions.

**AI governance.** LLM-based analyses run only on a manual Owner start, through the isolated Owner AI Worker. Scheduled and event-driven runs never use it. Bring Your Own AI is implemented but switched off. See [Academic access](ACADEMIC_ACCESS.md).

The Academic Evaluator has no administration or governance access.

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md).
