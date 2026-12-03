# Screenshot register

| Picture | sha256 (same as the original) |
|---|---|
| overview | `63b65a79479e8cbd2bbf92e67d23ee504a4a7d3ced48f81dcbff92df316d7d9f` |
| orchestrator | `e891d1fc658650b78fd4163824016dfeb2b0e41021bf4d80fbd195106bf2916b` |
| news_agent | `9360a15e0dc9b8cbc89ed9eeb70f36fe1c2f032fc81d1dd9b4b1f7f62bef20f6` |
| market_sentiment_agent | `b6ec5ea444be41cb80bbb61f4b117b269a1bc3cd932b7204771c2da9b62493c7` |
| macro_agent | `9b48a5e20ccbe573b6ea1df6a79711a9d11aae20995cda732d862930d6f90a62` |
| market_analyst_agent | `394d048aa2b05564378a602c423dabf908fcb4531a821812a0a09ed5b7f09d5e` |
| ai_research_lab | `f3d06a4cd2eff5836a6596548e7bded9bf200e0b8efd184a7a4a1b05861328d3` |

| Topic | Status |
|---|---|
| Who took them | The Owner, 2026-12-03, about 01:54 to 01:58 UTC |
| Build | Isolated rehearsal instance, environment `release`, build label `7a0a7ab-plus-e680ad9-llm`, image `sha256:eb66c0174469130fa5530b8c312423cd7a0ef1f020c16f79a2f5491b812b13a9`, running since 2026-12-03 00:48:37 UTC. **Not DEV, not `a9b88f0`, not Academic PROD** |
| How this was found | The pictures show a manual team run finished at 01:54:37 UTC and an LLM team run at 00:47 UTC. Both are stored in the rehearsal data (`run_d423b5cfde7d490a`, `run_934ce6076c474cf4`) and neither is in the DEV data (read-only check, 2026-12-03) |
| Older result in the pictures | The LLM run of 00:47 UTC was made before this build started (00:48:37), by an earlier build of the same rehearsal |
| Limit | The run time is visible on the Orchestrator and the four agent pictures. The Overview and the AI Research Lab show no run time; they come from the same series, with the same badge |
| Accepted release? | **No.** To be replaced after acceptance |
| Changes | None. Shown in full on the Owner's instruction (2026-12-03). The live news bar shows third-party headlines. The Owner decided to keep them (D-190) |
| Mode | Normal mode, not Academic Presentation |
| Market data in the chart | Binance public API. Rights to publish it are to be confirmed (D-036) |
| Not included | Market Reaction and Administration; reasons on their pages |
