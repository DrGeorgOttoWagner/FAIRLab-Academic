# Market Analyst Agent

[![Market Analyst Agent: liquidity, multi-timeframe table, ATR and ADX findings](../assets/screenshots/r1/FAIRLab_R1.0_06-04_market_analyst_liquidity_multitimeframe_atr_adx_findings.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_06-04_market_analyst_liquidity_multitimeframe_atr_adx_findings.jpg)

*Market Analyst Agent: stored analysis with indicators, OHLCV-derived liquidity, the multi-timeframe table and the findings. Owner view. Screenshot on Academic PROD, FAIRLab Release 1.0 (`2abed49`), 2026-12-09. Shown in full, unedited.*

**What you see**

- Indicators, relative volume, structure, resistance zones, Fibonacci, patterns
- Liquidity and imbalances, marked as OHLCV-derived, not order-book liquidity
- Multi-timeframe table (1wk, 1d, 4h): direction, trend, momentum, volatility, structure, data freshness
- Independent technical assessment: Neutral on 4h, supported by 1d and 1wk; research label, never a trading instruction
- Findings: ATR as value and % of price (1,503.06; 3.09 %), ADX with one decimal (32.6)

[![Market Analyst Agent: chart with support and resistance, Fibonacci, BOS and CHoCH](../assets/screenshots/r1/FAIRLab_R1.0_06-02_market_analyst_chart_sr_fibonacci_bos_choch.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_06-02_market_analyst_chart_sr_fibonacci_bos_choch.jpg)

*Chart on 4H with support and resistance, Fibonacci, BOS / CHoCH and the display-only indicator choices. Owner view.*

[![Market Analyst Agent: identity, deterministic and LLM-based analysis](../assets/screenshots/r1/FAIRLab_R1.0_06-01_market_analyst_identity_deterministic_and_llm_analysis.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_06-01_market_analyst_identity_deterministic_and_llm_analysis.jpg)

*Identity and status; deterministic analysis (Neutral) and an LLM-based analysis from a manual Owner run that disagrees with its deterministic baseline and has no decision authority. Owner view.*

[![Market Analyst Agent: methodology and EXP-02 aggregate table](../assets/screenshots/r1/FAIRLab_R1.0_06-05_market_analyst_methodology_exp02_aggregate_table.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_06-05_market_analyst_methodology_exp02_aggregate_table.jpg)

*Confidence and limitations, scientific methodology, agent responsibilities and the approved EXP-02 aggregate table per window. Owner view.*

**Timeframes.** The chart shows the candles of one timeframe. The multi-timeframe assessment (analysis timeframe and up to two higher timeframes) is part of the stored analysis, not of the chart.

**Liquidity.** Liquidity zones, fair-value gaps and order blocks are derived from candle highs and lows (OHLCV). No order-book or derivatives data are used.

**Owner and Academic Evaluator**

- Both roles use the same page: the operational analysis first, then **Scientific methodology and published evidence** (official, read-only).
- The Academic Evaluator can run this agent deterministically. The run is stored as the Evaluator's personal run, separate from other users and from the published results.
- LLM-based analysis is Owner only, started by hand through the isolated Owner AI Worker. It is never available to the Evaluator; Bring Your Own AI is switched off.

| | |
|---|---|
| Purpose | Describes the technical picture. |
| Functions | Trend, momentum, volatility, structure, support and resistance, Fibonacci, relative volume on up to three timeframes. |
| Input | Closed candles |
| Output | Technical direction |
| Known limits | Functional heuristic, not validated against outcomes. Reads no news, sentiment or macro input. |

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md).
