# Release identity and status

Status on 2026-12-09. **FAIRLab Release 1.0 is deployed and technically qualified.** The Owner closed the R1.0 software phase on 2026-12-09. The formal R1.0 freeze and the publication of this documentation update need separate Owner approval.

| Item | Status |
|---|---|
| Protocol | v1.2-rc5, approved, sha256 `b6b25ec3099ca765dc131f6700281fc8f7495690c144331f50d429cca1b76306` |
| Official experiment | `EXP-20261130T192501Z-2403df`, frozen; verified within the project |
| Tables 1 to 12 | Approved for the report (D-119, D-120) |
| Tables 13 to 21 | Approved for academic documentation, each with its own status (D-184); sha256 of the file `dd5b396731034e337b311094d22df39daecec783b181fdb45610da2ae3148287` (D-189) |
| EXT-01, EXT-02 | Executed and independently verified supplementary records; documented in this repository; not published in the Academic Evaluator application (OD-P5) |
| Application | **Release 1.0 = commit `2abed49`**, one common source for DEV and Academic PROD |
| Academic PROD | Operational behind the [FAIRLab Research Portal](https://fairlab.georgottowagner.com) with authenticated access; Release 1.0 deployed 2026-12-09 |
| DEV | Same commit; isolated data, accounts and configuration |
| Publication of results in the application | EXP-01 and EXP-02 published to the Academic Evaluator (D-186); EXT-01 and EXT-02 not published there, Owner access retained |
| Orchestration policy | Deterministic decision authority (D-194); LLM assessments explain only, Owner only, through the isolated Owner AI Worker |
| Bring Your Own AI | Implemented, switched off, not tested in the independent acceptance |
| Qualification | Technically qualified for both roles in both environments; scientific fingerprint unchanged; see [V&V §8](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance) |
| Independent Evaluator acceptance | First test CONDITIONAL GO (no P0); after the corrections, independent retest **GO** within the tested scope |
| FR-06 / DC-REF final check (R1-A20) | **Closed 2026-12-09.** FR-06 verified: regression test passed in the final suite, and a live Academic PROD run of Release 1.0 (2026-12-09 14:49 UTC) with a real Orchestrator LLM interpretation is labelled "LLM-assisted interpretation". DC-REF accepted on its passed regression test; it was **not exercised live** through the data-classes card. No configuration change and no LLM execution were made for this closure |
| Open release items | Formal freeze and handover (Owner); publication of this repository update (Owner) |
| Selective publication | Not confirmed by IU (D-076) |

## Release 1.0 deployment

| Point | Status on 2026-12-09 | Evidence |
|---|---|---|
| Source | Commit `2abed49` (corrections of the independent acceptance); test expectation corrected in `03bd8a2` | Release manifest |
| Academic PROD | Application image `sha256:7fbe2a25…`, deployed 14:07 UTC; ML service and Owner AI Worker unchanged | Release manifest; post-deployment checks |
| Rollback | Previous image retained; verified backup taken before the deployment | Release manifest |
| Accounts, settings, analyses, activity records, publication approvals, run pins, model binding | Unchanged by the deployment | Post-deployment checks |
| Scientific fingerprint (23 entries) | Equal to the baseline in DEV and Academic PROD | Read-only check |

## History

| Version | State |
|---|---|
| `f473a49` | Passed the functional test on 2026-12-02, ten minor findings (FR-01 to FR-10) |
| `3d054ee` | Corrections; replaced |
| `a6d4b62` | Re-checked 2026-12-02: **NOT READY**, FR-06 only |
| `e680ad9` | DC-REF corrected; replaced |
| `a9b88f0` | FR-06 corrected; DEV candidate of 2026-12-03 (state of the repository tag `v1.0.0`) |
| M1 (2026-12-08) | First Academic PROD deployment line: unified Overview, Orchestrator, News and Market Sentiment pages; academic access, Owner AI Worker, D-194 policy |
| `0264b64`, `62f6921` | UAT corrections (Orchestrator consistency, run notes); Macro and Market Analyst pages (M2) |
| **`2abed49`** | **Release 1.0**: corrections of the independent Evaluator acceptance; deployed 2026-12-09 |

## What the labels mean

| Label | Meaning |
|---|---|
| V-S10 | Recomputed exactly: 3,630 comparisons, no difference |
| V-R2 | Identical to a verified reference run |
| V-0 | Stored value, **not** recomputed |
| Supplementary | Recomputed records outside the official experiment |

"Independently verified" means a separate check inside the project. It is not external peer review.
