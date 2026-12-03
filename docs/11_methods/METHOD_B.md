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
| Final model | Trained once on all 4,836 sentences, then frozen by hash |

**Result.** Macro-F1 was 0.736 inside the PhraseBank (nested cross-validation) but 0.473 on SEntFiN E1. The model did not transfer well. This negative result is reported as such.

**Not published:** the trained model and the sentences, because of their licence (CC BY-NC-SA 3.0).
