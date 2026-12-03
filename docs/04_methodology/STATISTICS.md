# Statistics and formulas

## Classification (EXP-01)

With $TP_k$, $FP_k$, $FN_k$ for class $k$ and $n$ headlines:

$$ \text{accuracy} = \frac{\sum_k TP_k}{n}, \qquad P_k = \frac{TP_k}{TP_k + FP_k}, \qquad R_k = \frac{TP_k}{TP_k + FN_k} $$

$$ F1_k = \frac{2 P_k R_k}{P_k + R_k}, \qquad \text{macro-F1} = \frac{1}{3}\sum_{k} F1_k, \qquad \text{balanced accuracy} = \frac{1}{3}\sum_k R_k $$

## Paired test

Only EXP-01 has hypothesis tests. With $b$ and $c$ the headlines that only the first or only the second method got right:

$$ p = \min\bigl(1,\; 2 \cdot P[X \le \min(b, c)]\bigr), \qquad X \sim \mathrm{Bin}(b + c, \tfrac{1}{2}) $$

The three p-values are adjusted with Holm's method. **No significance threshold was fixed**, so exact values, effects and intervals are reported.

## Agreement

$$ \kappa = \frac{p_o - p_e}{1 - p_e} $$

$p_o$: observed agreement, $p_e$: agreement expected by chance. Cohen's version compares two methods, Fleiss' version all three.

## Intervals

95 % percentile bootstrap, 1,000 resamples, seed 42, the same resamples for every method. In EXP-02 they are exploratory and probably **too narrow**, because events overlap.

## Market measures (EXP-02, EXT-01)

$$ ret_w = \frac{\text{close}}{\text{open}} - 1, \qquad vol\_ratio_w = \frac{V_{window}}{V_{pre}}, \qquad rv\_ratio_w = \frac{\sigma_{window}}{\sigma_{pre}} $$

**Direction agreement:** share of positive labels followed by a rise and negative labels followed by a fall, compared with the base rate. It is a description, not a forecast quality.

**Baseline:** 274 pseudo-events per window, at times without collected news.

References: McNemar (1947), Holm (1979), Cohen (1960), Fleiss (1971), Efron and Tibshirani (1994), Dietterich (1998); see [References](../10_references/REFERENCES.md).
