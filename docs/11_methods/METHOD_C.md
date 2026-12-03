# Method C: FinBERT

**Idea.** A language model that was pretrained on large text collections and adapted to finance by its authors (Araci, 2019). FAIRLab only applies it.

| Item | Value |
|---|---|
| Model | `ProsusAI/finbert`, revision `0bc2ac10…` |
| Architecture | BERT-base: 12 layers, hidden size 768, 12 heads |
| Input | At most 64 tokens; no evaluated text was cut |
| Run | CPU, deterministic, seed 42 |
| Trained by FAIRLab | No |

With the three output values $z_k$ of the model:

$$ P(y = k) = \frac{e^{z_k}}{\sum_j e^{z_j}}, \qquad \hat{y} = \arg\max_k P(y = k) $$

**Result on E1.** Accuracy 73.1 % [72.1, 74.2], macro-F1 0.734. FinBERT was best overall, but not on every measure: Method A had higher negative precision and neutral recall.

**Limits.** Part of FinBERT's pretraining data is not public, so an overlap with the benchmark cannot be excluded. Benchmark quality does not prove quality on crypto news.

**Not published:** the model weights (licence CC BY-NC-SA 4.0).
