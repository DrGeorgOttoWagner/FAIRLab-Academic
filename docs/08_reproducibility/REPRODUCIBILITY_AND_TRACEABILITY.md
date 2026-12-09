# Reproducibility and traceability

Sources: [P] §3–§5, §10–§11; [S10]; [I]; [T-A1]; [T-A2]; [X-L]; [DL] D-061, D-080, D-111, D-112, D-115, D-118 – D-120, D-129. Source keys are defined in [Source keys](../14_governance/SOURCE_KEYS.md). Hashes are given in full where the source gives them in full, otherwise in the abbreviated form of the source (first and last characters). No host, path, account or credential information is reproduced.

## 1. Pinned identities

### 1.1 Protocol and conventions

| Item | Identity |
|---|---|
| Task 2 protocol v1.2-rc5 (approved, D-080) | sha256 `b6b25ec3099ca765dc131f6700281fc8f7495690c144331f50d429cca1b76306` |
| Protocol v1.1 (in force for the market measures) | sha256 `3f2a6d28…5e74a` |
| Measurement conventions CL-01 v0.2 (approved, D-058) | sha256 `2ee9c9af…8f79` |
| Earlier protocol drafts (preserved unchanged) | rc1 `a57345fc…dac4`; rc2 `6369bcfd…6e2c`; rc3 `207b763e…7016`; rc4 `84d2ab31…aba0` |

### 1.2 Datasets

| Dataset | Identity |
|---|---|
| Financial PhraseBank v1.0 | Hugging Face `takala/financial_phrasebank`, commit `8d3fe0c36d5feec6b3cc5e455b0fcb4820fb9964`; zip sha256 `0e1a06c4900fdae46091d031068601e3773ba067c7cecb5b0da1dcba5ce989a6` |
| SEntFiN 1.0 | GitHub `pyRis/SEntFiN`, commit `eba43610fe3cb57a3e5773cd6c037da1f8992ad5`; csv sha256 `570af7ba58f724f3fcc414dd5ba80da5b1a3b342134d76c6ebdf53a32c54a92f`; LICENSE `961d3298…f03a` |
| FAIRLab-T2-GDELT-BTC v1.0 (frozen) | Archive sha256 `9a5bfa51d32a65e1f30c77e93353a3ccff0f39de2a5c05f68068c77addfa833b`; dataset fingerprint `f5dd8d8deef21c2e32537babad49fae5f0222be4d3931a3b0b7e4b5d050f90a7` (D-061) |
| BTC/USDT one-minute bars | Binance public data; bar hashes recorded in the run manifest |

### 1.3 Derived populations [P §5–§6]

| Population | Identity |
|---|---|
| E1 (7,795 headlines) | ids sha256 `b85b28c5…cdb9` (sha256 of the comma-joined ascending `S No.` list) |
| E2 (1,588 headlines) | ids sha256 `97229af3…f0d` |
| FPB prepared texts (4,836 sentences) | sha256 `3cf688e7…397c` |
| Method B fold assignment | sha256 `a22dfbc6…0f6f` (scikit-learn 1.9.1; group labels by first occurrence) |

### 1.4 Methods and models [P §3–§4]

| Method | Identity |
|---|---|
| A: `rule-news-sentiment/1.2` | Module sha256 `f9401475…a1ba9772` (unchanged; prior work) |
| B: `tfidf-lr/1.0` | Identity = model version + artefact sha256 + prediction-equivalence evidence (the artefact bytes differ across process lifetimes; §3). Official experimental artefact `EXP-20261130T192501Z-2403df` (`b965a5bb…`); the operational artefact used for live classification is `EXP-20261129T043153Z-bd2f47` (`818a1dd7…`), with bit-identical learned parameters ([Method B](../11_methods/METHOD_B.md)) |
| C: FinBERT | `ProsusAI/finbert` revision `0bc2ac10dda6929bcb1f77ccc43c7ec5c424f031`; `model.safetensors` sha256 `e5897858ff819aad7629b96ce521ae5477952d03634ef5dd30ed2d76357a9f00` (= Hub LFS hash); `config.json` `f6449ddd…1abe`; `tokenizer_config.json` `ffc7913f…b9d9`; `vocab.txt` `07eced37…38a3`; `special_tokens_map.json` `303df45a…00e3` |

### 1.5 Official experiment and records

| Item | Identity | Source |
|---|---|---|
| Official experiment | `EXP-20261130T192501Z-2403df` (OFFICIAL, completed 2026-11-30 19:40:42Z, frozen) | [S10] |
| Official configuration | `config_sha256` `2bd04afc9fd4f2b47ec7a2d0e5a6500d6cebde9606521135d25f436ed3f68ede` (13 keys = locked preset) | [S10] |
| Official authorisation record (write-once) | sha256 `f5333d911d6b5ab942c491f8da35e109f334983076603bcbd24c3f8eb3a443ea`; binds protocol sha256 and decisions D-080 + D-116 | [S10]; [I] check 6.2 |
| Stage-10 input: SCIENTIFIC market-reaction run | `c366c5deea1f4054bb9758dee1cf415a0c551162d98fe74c3f0cd860f8ec999b` (pinned as official experiment input, D-115); manifest sha256 `5976ff64…` | D-115; [I] check 6.3 |
| Experiment files (17, frozen) | e.g. `manifest.json` `a4f616b6…`, `evaluation.json` `e9ea4e41…`, `market.json` `421a3fb8…`, `btc_classes.json` `723df193…` | [I] check 6.1 |
| Research database file | sha256 `0cabb4e1710eaa33f3ae9c2a95f1d92b7674a7750ba03841511d752c148edd23` (1 SCIENTIFIC + 4 DEVELOPMENT runs) | [I] check 6.4 |
| Evidence seal | `EVIDENCE.SHA256` sha256 `d25939ac0f475ddd2fe7b9447461953227b94fef208fecbe877e1fbc846eda7c`; 1,106 entries, 0 failures | [I] check 6.5 |
| EXT-01 record | digest `520b893c3360d9da560341b99aba6b42627ef04b1f9e06c3aacd8fc53ae5cb15` | [I] check 6.6 |
| EXT-02 record | digest `f91590d00e72c6fff531ae78d716ffcb9a4486574713824d6ee7a0d3ec9f3498` | [I] check 6.6 |
| Persisted-value extract for Addendum 2 | sha256 `6b628db657ab496d…` | [T-A2] header |

### 1.6 Results documents

| Document | sha256 | Approval |
|---|---|---|
| Official results tables, Tables 1–10 | `ab827170fdfb3721eca0a034b64120690f64a190b3a9872db96bf0693789b5ca` | D-119 |
| Addendum 1, Tables 11–12 | `f905a2cf31b7ae7679854a683825252345e17eb3f3012a466c5022fd83f37e9b` | D-120 |
| Addendum 2, Tables 13–21 (version used for this repository) | `dd5b396731034e337b311094d22df39daecec783b181fdb45610da2ae3148287` | Owner approval for academic documentation, 2026-12-02 (stated in its header) |
| Consolidated scientific results review v1.1 (version used for this repository) | `a1d2fd759666e80a8df22d30a591744af069e96c8331516469debd659a937249` | D-182 (disposition; v1.1 implements it) |

The last two hashes were computed when this repository was prepared; the first two equal the hashes recorded in the approval decisions.

### 1.7 Builds

| Build | Identity | Role |
|---|---|---|
| R1.0 scientific baseline | Commit `666e51b`; application image `sha256:0fb936d1…12a4ad`; ML image `sha256:46c43b32…ce355` | Producer of the official experiment (D-111, D-112) |
| Pinned extension image | Commit `b5c7928`; image `sha256:d07d7d69…` | Execution of EXT-01 and EXT-02 (D-129); retained for exact reproduction [I] check 7.1 |
| DEV release (passed the functional test; not accepted by the Owner) | Commit `f473a49`; image `sha256:77d9c9a2…` | Final HOAT [H] |
| Former candidate | Commit `3d054ee` | Corrections FR-01 … FR-10; replaced by later candidates |
| Former candidate | Commit `a6d4b62`; image `sha256:21c6170b…` | Re-checked 2026-12-02: NOT READY (FR-06 only) |
| Former candidate | Commit `e680ad9`; image `sha256:b397afe0…` | Data-class reference corrected (DC-REF); not re-checked separately |
| Former candidate | Commit `a9b88f0`; image `sha256:78c6e31e…` | FR-06 corrected; superseded by Release 1.0 |
| **Release 1.0** | Commit `2abed49`; Academic PROD application image `sha256:7fbe2a25…`; ML image `sha256:46c43b32…ce355` (unchanged since the scientific baseline); Owner AI Worker image `sha256:8a854118…` | Deployed 2026-12-09 to Academic PROD and DEV from one common source; scientific fingerprint (23 entries) equal to its baseline in both environments; see [V&V §8](../06_verification/VERIFICATION_AND_VALIDATION.md#8-release-10-qualification-and-independent-acceptance) and [status](../14_governance/RELEASE_AND_STATUS.md) |

### 1.8 Software environment of the official run [T-A1]

Python 3.12.16; scikit-learn 1.9.1; transformers 4.57.6; torch 2.15.0+cpu; tokenizers 0.22.2; numpy 2.5.4; scipy 1.18.1; deterministic algorithms; one thread; CPU-only PyTorch; dependency lock with hashes [P §10].

## 2. Manifest contents [P §10]

Each official run manifest contains: all dataset and model hashes; the Method B configuration, cross-validation results and artefact sha256; the E1/E2 id hashes and the fold-assignment hash; prediction records, raw metric output, logs and resource measurements; the code commit and image digests; and the hashes of the protocol, the measurement conventions and the dataset fingerprint.

## 3. Reproducibility levels: requirements and observations

| Level | Requirement [P §10] | Observed |
|---|---|---|
| **(a) Same-platform deterministic reproduction** (re-execution by FAIRLab with the same image and inputs) | A and B predictions identical; B artefact byte-identical; C labels identical, probabilities within 1e-5 | Two re-executions within one ML process: artefact and all predictions byte-identical [P §10]. The official run reproduced all 9,383 benchmark and 274 BTC predictions of the reference run exactly (labels and scores) [S10 F.2]. **Qualification:** the B artefact bytes differ across ML process lifetimes while the fitted state, predictions and metrics are identical (OBS-V-22; `../06_verification/` §5) |
| **(b) Exact metric agreement** (official metrics vs independent recomputation from the persisted predictions) | Exact for all metrics, CIs, McNemar/Holm, κ and the Experiment B tables | Exact; 0 findings; stage-10 recomputation 3,630 comparisons, 0 differences [S10] |
| **(c) Cross-platform numerical equivalence** (independent reference models on arm64 vs FAIRLab's predictions on x86-64) | B labels identical, probabilities within 1e-6; C labels identical except counted near-ties (top-two gap < 1e-3), probabilities within 1e-4 | B 9,657 / 9,657 labels (Δ ≤ 2.1e-7); C 9,657 / 9,657 (Δ ≤ 8.4e-6); 0 near-tie label differences [P §10; S10] |

**How (b) and (c) relate** [P §10]: official metrics are a deterministic function of the persisted predictions, so independent code must reproduce them exactly (b). Level (c) checks that the persisted predictions are the correct outputs of the pinned models. The official metrics remain those of FAIRLab's persisted predictions.

## 4. Traceability chain

**Scientific chain** ([RS] §13): research question → protocol section → frozen dataset (hash) → model (revision) → metric → official experiment id → result table → conclusion. Every result table in `../05_results/` was generated by script from the frozen record (no manual transcription) and carries its verification status; every interpretation cites the binding review [R].

**Product chain** ([RS] §13): requirement → architecture component → verification method → test evidence (HOAT section or verification check). See [`REQUIREMENTS_ENGINEERING.md`](../02_requirements/REQUIREMENTS_ENGINEERING.md) §5.

**Decision chain:** every methodological, governance and release decision is recorded in the project decision log and cited here by its identifier (D-nnn).

## 5. What external readers can and cannot reproduce

| External readers **can** | External readers **cannot** |
|---|---|
| Inspect the complete methodology, definitions, configurations, pins and hashes in this repository | Execute the complete application: the platform, Method A, the experiment engine, the market-reaction implementation, the runtime and the data are absent [P §10] |
| Obtain the public datasets (FPB, SEntFiN) and the FinBERT model at the pinned revisions under their own licences, and check them against the published hashes | Obtain the frozen Bitcoin event dataset or its headlines (publisher rights; owner policy) |
| Reconstruct the SEntFiN populations E1 and E2 and the FPB preparation from the documented rules and compare the id hashes | Obtain the trained Method B artefact or any item-level prediction (owner policy; derivative of licensed data) |
| Train a Method B model with the documented configuration and compare aggregate behaviour (cross-platform differences in probabilities are expected within the stated tolerances) | Reproduce Method A's outputs (prior-work implementation not disclosed) |
| Apply FinBERT at the pinned revision to the reconstructed benchmark and compare the aggregate metrics | Recompute the Experiment B tables, EXT-01 or EXT-02 (frozen event dataset and implementation not distributed) |
| Verify the official aggregates for internal consistency (for example, confusion-matrix totals against supports and predicted-class counts) | Verify the evidence seal or the records directly |

Further verification and a demonstration of the original application are possible only through authenticated access to the operational academic application through the [FAIRLab Research Portal](https://fairlab.georgottowagner.com) (D-073; README).
