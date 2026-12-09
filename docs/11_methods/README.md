# AI methods and models

Four kinds of processing are kept apart.

| Kind | Where | Trained here? |
|---|---|---|
| Rule-based NLP | [Method A](METHOD_A.md) | No, reused |
| Classical machine learning | [Method B](METHOD_B.md) | Yes |
| Deep learning | [Method C](METHOD_C.md) | No, pretrained |
| Optional LLM interpretation | [Agents and Orchestrator](AGENTS.md) | No; not part of the experiments |

[![Methods A, B and C: processing and evaluation.](../assets/figures/fig_methods_processing.svg)](../assets/figures/fig_methods_processing.svg)

[Open full size (SVG)](../assets/figures/fig_methods_processing.svg)

*Methods A, B and C: processing and evaluation. Source: protocol v1.2-rc5.*

The three scores are not comparable with each other and are not probabilities of being correct.

The complete research and machine-learning pipeline, from the research questions to the frozen evidence, is described in [End-to-end research and ML pipeline](END_TO_END_PIPELINE.md) (R1-A34).
