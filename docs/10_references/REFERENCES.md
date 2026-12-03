# References

Source: approved scientific bibliography v1.1 ([B], D-082), APA 7. Metadata of the core references were verified against Crossref, the arXiv API, OpenAlex and the IU task document when the bibliography was approved; residual notes are carried over. No reference has been added beyond the approved bibliography.

## 1. Core scientific references

Araci, D. (2019). *FinBERT: Financial sentiment analysis with pre-trained language models* [Master's thesis, University of Amsterdam]. arXiv. https://doi.org/10.48550/arXiv.1908.10063

Dietterich, T. G. (1998). Approximate statistical tests for comparing supervised classification learning algorithms. *Neural Computation, 10*(7), 1895–1923. https://doi.org/10.1162/089976698300017197

Efron, B., & Tibshirani, R. J. (1994). *An introduction to the bootstrap*. Chapman and Hall/CRC. https://doi.org/10.1201/9780429246593

Holm, S. (1979). A simple sequentially rejective multiple test procedure. *Scandinavian Journal of Statistics, 6*(2), 65–70. https://www.jstor.org/stable/4615733

Loughran, T., & McDonald, B. (2011). When is a liability not a liability? Textual analysis, dictionaries, and 10-Ks. *The Journal of Finance, 66*(1), 35–65. https://doi.org/10.1111/j.1540-6261.2010.01625.x

MacKinlay, A. C. (1997). Event studies in economics and finance. *Journal of Economic Literature, 35*(1), 13–39. https://www.jstor.org/stable/2729691

Malo, P., Sinha, A., Korhonen, P., Wallenius, J., & Takala, P. (2014). Good debt or bad debt: Detecting semantic orientations in economic texts. *Journal of the Association for Information Science and Technology, 65*(4), 782–796. https://doi.org/10.1002/asi.23062

Rognone, L., Hyde, S., & Zhang, S. S. (2020). News sentiment in the cryptocurrency market: An empirical comparison with Forex. *International Review of Financial Analysis, 69*, Article 101462. https://doi.org/10.1016/j.irfa.2020.101462

Shearer, C. (2000). The CRISP-DM model: The new blueprint for data mining. *Journal of Data Warehousing, 5*(4), 13–22.

Sinha, A., Kedas, S., Kumar, R., & Malo, P. (2022). SEntFiN 1.0: Entity-aware sentiment analysis for financial news. *Journal of the Association for Information Science and Technology, 73*(9), 1314–1335. https://doi.org/10.1002/asi.24634

Tetlock, P. C. (2007). Giving content to investor sentiment: The role of media in the stock market. *The Journal of Finance, 62*(3), 1139–1168. https://doi.org/10.1111/j.1540-6261.2007.01232.x

**Notes.** Araci (2019) is a master's thesis and preprint. Loughran and McDonald (2011) is cited as theoretical background on lexicon-based financial sentiment; it is not stated or implied that Method A implements their lexicon (Method A's lexicon is FinTechAdvisor prior work). Efron and Tibshirani is cited in the 1994 DOI edition; the printed volume is catalogued as 1993, and the two are not mixed.

## 2. Reserve references from the approved bibliography (cited where the text needs the claim)

Kaufman, S., Rosset, S., Perlich, C., & Stitelman, O. (2012). Leakage in data mining: Formulation, detection, and avoidance. *ACM Transactions on Knowledge Discovery from Data, 6*(4), 1–21. https://doi.org/10.1145/2382577.2382579

Devlin, J., Chang, M.-W., Lee, K., & Toutanova, K. (2019). BERT: Pre-training of deep bidirectional transformers for language understanding. In *Proceedings of NAACL-HLT 2019* (pp. 4171–4186). https://doi.org/10.18653/v1/N19-1423 *(listed in the bibliography as a reserve entry to be re-verified before use; metadata not re-verified here)*

Corbet, S., Larkin, C., Lucey, B. M., Meegan, A., & Yarovaya, L. (2020). The impact of macroeconomic news on Bitcoin returns. *The European Journal of Finance, 26*(14), 1396–1416. https://doi.org/10.1080/1351847X.2020.1737168

## 3. Data, model, software and provider attribution

| Item | Attribution (version or identity) | Licence or terms (as recorded) |
|---|---|---|
| Financial PhraseBank v1.0 | Malo et al. (2014); Hugging Face `takala/financial_phrasebank` at commit `8d3fe0c3…`; https://huggingface.co/datasets/takala/financial_phrasebank | CC BY-NC-SA 3.0 Unported |
| SEntFiN 1.0 | Sinha et al. (2022); GitHub `pyRis/SEntFiN` at commit `eba43610…`; https://github.com/pyRis/SEntFiN | MIT (repository); headline texts © the publishers |
| FinBERT | Araci (2019); `ProsusAI/finbert` at revision `0bc2ac10…`; https://huggingface.co/ProsusAI/finbert | CC BY-NC-SA 4.0 (model card, as recorded) |
| scikit-learn | Pedregosa, F., et al. (2011). Scikit-learn: Machine learning in Python. *Journal of Machine Learning Research, 12*, 2825–2830. https://jmlr.org/papers/v12/pedregosa11a.html; version 1.9.1 | Not recorded in the sources |
| Hugging Face Transformers | Wolf, T., et al. (2020). Transformers: State-of-the-art natural language processing. In *Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations* (pp. 38–45). https://doi.org/10.18653/v1/2020.emnlp-demos.6 (22 authors; the APA 7 author list, first 19 authors, an ellipsis and the last author, is to be completed from the Crossref record); version 4.57.6 | Not recorded in the sources |
| PyTorch | Version 2.15.0 (CPU) | Not recorded in the sources |
| GDELT Project | DOC 2.0 metadata used to build the frozen BTC news dataset; https://www.gdeltproject.org/ | GDELT terms; headlines © the publishers |
| Binance public market data | BTC/USDT one-minute bars; https://data.binance.vision/ | As recorded in the protocol (CC BY-NC-SA 4.0) |
| alternative.me Crypto Fear & Greed Index | Daily index (context variable); https://alternative.me/crypto/fear-and-greed-index/ | Attribution required |
| U.S. Bureau of Labor Statistics and Federal Reserve release schedules | Macro-release calendar for the `MACRO_RELEASE` flag; https://www.bls.gov/schedule/ ; https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm | Public schedule facts |
| FinTechAdvisor | The author's own earlier, private software (prior work); baseline `cea62b05`; Method A's implementation unchanged since 2026-09-27; reused under the owner's authorisation (D-052); not distributed | Proprietary |

The provider URLs were verified when the bibliography was approved and were not re-fetched for this repository.
