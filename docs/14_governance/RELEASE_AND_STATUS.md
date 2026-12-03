# Release identity and status

Status on 2026-12-03. **This documentation is a candidate. It is not accepted and not published.**

| Item | Status |
|---|---|
| Protocol | v1.2-rc5, approved, sha256 `b6b25ec3099ca765dc131f6700281fc8f7495690c144331f50d429cca1b76306` |
| Official experiment | `EXP-20261130T192501Z-2403df`, frozen; verified within the project |
| Tables 1 to 12 | Approved for the report (D-119, D-120) |
| Tables 13 to 21 | Approved for academic documentation, each with its own status (D-184); sha256 of the file `dd5b396731034e337b311094d22df39daecec783b181fdb45610da2ae3148287` (D-189) |
| EXT-01, EXT-02 | Verified supplementary records |
| Application | Candidate `a9b88f0` runs on DEV; **final check open, not accepted** |
| Academic PROD | Planned, not deployed |
| Publication of results (G-7) | Not active |
| Selective publication | Not confirmed by IU (D-076) |

## Current candidate `a9b88f0`

| Point | Status on 2026-12-03 | Evidence |
|---|---|---|
| Deployed on DEV | Yes, 01:33:49 UTC | Commit label and image read on the server |
| Image | `sha256:78c6e31e60919ae68302cf2dfd62c16fb60f4878d8e815f9619adc7cc670675f` | Read on the server |
| Protected scientific data before the final test | Identical to the reference of 2026-12-02 | Read-only fingerprint, 01:43 UTC |
| Evidence seal (1,106 files) | Last checked 2026-12-02; final check **open** | |
| 180 regression tests, 43 deployment checks | Passed, **as reported by the developer**; not repeated | Handover note |
| FR-06 (timeline label) | Corrected, as reported; live check **open** | |
| DC-REF (data-class reference) | Corrected, as reported; live check **open** | |
| Final verdict, Owner acceptance | **Not given** | |
| Academic PROD | Not deployed | |

## History of the candidates

| Version | State |
|---|---|
| `f473a49` | Passed the functional test on 2026-12-02, ten minor findings (FR-01 to FR-10) |
| `3d054ee` | Corrections; replaced |
| `a6d4b62` | Re-checked 2026-12-02: **NOT READY**, FR-06 only |
| `e680ad9` | DC-REF corrected; replaced |
| `a9b88f0` | FR-06 corrected; current, final check open |

## What the labels mean

| Label | Meaning |
|---|---|
| V-S10 | Recomputed exactly: 3,630 comparisons, no difference |
| V-R2 | Identical to a verified reference run |
| V-0 | Stored value, **not** recomputed |
| Supplementary | Recomputed records outside the official experiment |

"Independently verified" means a separate check inside the project. It is not external peer review.
