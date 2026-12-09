# Method B: TF-IDF and logistic regression

**Idea.** Turn each headline into weighted word counts and learn a linear classifier. Built with scikit-learn (Pedregosa et al., 2011).

**Text to numbers.** Lower case, accents removed, single words and word pairs, no stop-word list. With count $c_{t,d}$ of term $t$ in text $d$:

$$ w_{t,d} = (1 + \ln c_{t,d}) \cdot \mathrm{idf}_t, \qquad \mathbf{x}_d = \frac{\mathbf{w}_d}{\lVert \mathbf{w}_d \rVert_2} $$

The idf factor is the one implemented in the pinned scikit-learn version.

**Classifier.** Logistic regression over three classes; the class with the highest probability wins:

$$ P(y = k \mid \mathbf{x}) = \frac{e^{\mathbf{\beta}_k^\top \mathbf{x} + b_k}}{\sum_j e^{\mathbf{\beta}_j^\top \mathbf{x} + b_j}}, \qquad \hat{y} = \arg\max_k P(y = k \mid \mathbf{x}) $$

| Step | Setting |
|---|---|
| Training data | Financial PhraseBank, 4,836 prepared sentences (1,361 positive, 2,871 neutral, 604 negative) |
| Class balance | Balanced class weights |
| Search | `min_df` 1, 2, 3 and `C` 0.01, 0.1, 1, 10, 100 |
| Validation | Stratified 5-fold; similar sentences stay in one fold; score: macro-F1 |
| Chosen | `min_df` 1, `C` 10 |
| Final model | At the end of each training run, refitted once on all 4,836 sentences and frozen by hash. The procedure ran in exploratory runs (2026-11-29, development artefacts, not results) and in the official EXP-01 run (2026-11-30), whose refit is the official model |

**Result.** Macro-F1 was 0.736 inside the PhraseBank (nested cross-validation) but 0.473 on SEntFiN E1. The model did not transfer well. This negative result is reported as such.

**Not published:** the trained model and the sentences, because of their licence (CC BY-NC-SA 3.0).

## Experimental artefact and operational model

| Identity | Version | Artefact sha256 | Role |
|---|---|---|---|
| Official experimental artefact | `EXP-20261130T192501Z-2403df` | `b965a5bb…` | trained and evaluated in the official EXP-01 run; its cross-validation report holds the nested macro-F1 0.7357 (SD 0.0113; outer seed 43; FPB 50 % agreement, n = 4,836) |
| Operational artefact | `EXP-20261129T043153Z-bd2f47` | `818a1dd7…` | trained on 2026-11-29 in an exploratory run with the same configuration; activated for live classification and the agents |

The learned parameters of the two artefacts (TF-IDF vocabulary and idf weights, coefficients, intercepts) are bit-identical; the artefacts are nevertheless distinct files. The Academic PROD ML store holds the operational artefact only, so the Benchmark there states that the cross-validation report of the experiment's own model is not available in that environment; the official experiment's run log records the same outer-fold values (mean 0.7357). The binding was kept for Release 1.0 by Owner decision (FA-D1, 2026-12-09). Details: [end-to-end pipeline §5.3](END_TO_END_PIPELINE.md#53-method-b-experimental-artefact-and-operational-binding).
