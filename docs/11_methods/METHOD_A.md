# Method A: rule-based NLP

**Idea.** Count positive and negative terms in the headline. No training data.

**Origin.** Reused unchanged from FinTechAdvisor, the author's earlier private work (`rule-news-sentiment/1.2`). Only the behaviour is described; the word list and code are not published.

**Tone score**, with $P$ positive terms, $N$ negative terms and $H$ hits in total:

$$ s = \frac{P - N}{H}, \qquad \text{limited to } [-1, 1] $$

| Score | Class |
|---|---|
| $s < -0.1$ | negative |
| $-0.1 \le s \le 0.1$ | neutral |
| $s > 0.1$ | positive |

**Expected Market Impact (EMI).** Phrase and entity rules give a second, separate judgement about the likely market direction. EMI is never compared with the human labels. Methods B and C have no EMI.

**Strength and weakness on E1.** A polar label was usually right, but most polar headlines were missed: negative precision 0.902, negative recall 0.278 ([Table 3](../05_results/EXP-01_RESULTS.md)).

**Limits.** Rules miss context and unusual wording. The evaluation covers the scoring component only, not FinTechAdvisor as a whole.

More: [Research methodology](../04_methodology/RESEARCH_METHODOLOGY.md), [Limitations](../07_limitations/SCIENTIFIC_LIMITATIONS.md). Related method family: Loughran and McDonald (2011), [References](../10_references/REFERENCES.md). Method A does not implement their word list.
