# Data dictionary

| Dataset | Content | Size used | Licence | Published here? |
|---|---|---|---|---|
| SEntFiN 1.0, E1 | Headlines with one entity, human label | 7,795 | MIT; headlines © publishers | Aggregates only |
| SEntFiN 1.0, E2 | Several entities, same label | 1,588 | as above | Aggregates only |
| Financial PhraseBank | Sentences with human label, trains Method B | 4,836 | CC BY-NC-SA 3.0 | No |
| BTC news (GDELT) | Event time and headline metadata | 274 events, 222 times | Headlines © publishers | Aggregates only |
| BTC/USDT bars (Binance) | One-minute bars | Event windows | CC BY-NC-SA 4.0 and provider terms | Aggregates only |

## Main fields

| Field | Meaning |
|---|---|
| `t0` | First observation by GDELT on a 15-minute grid. **Not** the publication time |
| `w` | Window: 5, 15, 30, 60 or 240 minutes |
| `ret_w` | Return in the window: close / open − 1 |
| `pre_ret_w` | Return in the window before `t0` |
| `vol_ratio_w` | Volume in the window / volume before |
| `rv_ratio_w` | Per-minute log-return volatility in the window / before |
| Tone class | Negative, neutral or positive, per method |
| EMI class | Expected Market Impact, Method A only |
| Flags | `CO_TIMED`, `OVERLAP_W`, `PRE_EVENT_NEWS`, `MACRO_RELEASE`, `COVERAGE_GAP`, `PRICE_REPORT` |

## How the events were built

1,457 records were collected on 28 and 29 November 2026 for 28 September to 27 November 2026; 274 events remained. 24 of 61 days were classed COVERED (at least 10 records; even such a day is not a complete record of all Bitcoin news), 13 LOW, 21 EMPTY and 3 MISSING. A day without records is not a day without news.

More: [Methodology](RESEARCH_METHODOLOGY.md), [Reproducibility](../08_reproducibility/REPRODUCIBILITY_AND_TRACEABILITY.md).
