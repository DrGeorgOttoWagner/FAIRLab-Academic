# AI Research Lab

[![AI Research Lab: official benchmark EXP-01 of Methods A, B and C on SEntFiN E1](../assets/screenshots/r1/FAIRLab_R1.0_07-08_benchmark_exp01_e1_performance.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-08_benchmark_exp01_e1_performance.jpg)

*AI Research Lab, Benchmark: official EXP-01 results of Methods A, B and C on SEntFiN E1 (n = 7,795). Owner view. Screenshot on Academic PROD, FAIRLab Release 1.0 (`2abed49`), 2026-12-09. Shown in full, unedited.*

**What you see**

- Tabs: Live Classification, Datasets, Models & Training, Benchmark, Experiments, Research Results
- Accuracy, balanced accuracy, macro-F1 and weighted F1 per method, with 95 % bootstrap intervals where the protocol defines them
- Majority-class baseline (36.2 %) as a statistical reference, not a method
- Per-class precision and recall, then the confusion matrices
- The colours differ from the report charts

| | |
|---|---|
| Purpose | Shows datasets, models, experiments and results. |
| Functions | Official and supplementary results are labelled apart; inference on your own headlines. |
| Input | Official records |
| Output | Results with verification status |
| Known limits | Live classification uses operational models and is never official evidence. |

## Live Classification

[![AI Research Lab: Live Classification of newly acquired headlines](../assets/screenshots/r1/FAIRLab_R1.0_07-01_live_classification_classified_news_top.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-01_live_classification_classified_news_top.jpg)

*Live Classification: newly acquired headlines classified by Methods A, B and C, with agreement and expected impact. Owner view. Illustrates the interface only: operational models, not official results.*

[![AI Research Lab: classify your own headline](../assets/screenshots/r1/FAIRLab_R1.0_07-02_live_classification_table_classify_own_headline.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-02_live_classification_table_classify_own_headline.jpg)

*Live Classification, end of the table and "Classify your own headline". Owner view. Interface only: operational models, not official results.*

Live Classification and "Classify your own headline" use the models activated for live use. These are operational models, not official results; nothing entered is stored. For Method B, the operational artefact (`EXP-20261129T043153Z-bd2f47`, activated 2026-11-29) is distinct from the official EXP-01 artefact (`EXP-20261130T192501Z-2403df`). Both were trained with the same configuration; their learned parameters are bit-identical.

## Datasets

[![AI Research Lab: datasets Financial PhraseBank, SEntFiN, BTC news and market data](../assets/screenshots/r1/FAIRLab_R1.0_07-04_datasets_fpb_sentfin_btc_market_data.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-04_datasets_fpb_sentfin_btc_market_data.jpg)

*Datasets: Financial PhraseBank (training, Method B only), SEntFiN (benchmark), the frozen FAIRLab BTC News Dataset and BTC/USDT one-minute market data, each with role, version and licence. Owner view.*

[![AI Research Lab: reference configuration and actual partitions](../assets/screenshots/r1/FAIRLab_R1.0_07-05_datasets_reference_configuration_partitions.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-05_datasets_reference_configuration_partitions.jpg)

*Datasets: reference configuration (read-only) and the actual partitions of the official experiment (Research Protocol v1.2). Owner view.*

## Models & Training

[![AI Research Lab: model registry, Methods A and B](../assets/screenshots/r1/FAIRLab_R1.0_07-06_models_training_registry_method_a_b.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-06_models_training_registry_method_a_b.jpg)

*Models & Training: model registry and the active versions of Methods A and B. Owner view.*

[![AI Research Lab: Methods B and C in detail](../assets/screenshots/r1/FAIRLab_R1.0_07-07_models_training_method_b_c_details.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-07_models_training_method_b_c_details.jpg)

*Models & Training: Method B configuration and model selection; Method C, the pretrained FinBERT, used for inference only. Owner view.*

## Benchmark

[![AI Research Lab: confusion matrices, detailed metrics and paired tests](../assets/screenshots/r1/FAIRLab_R1.0_07-09_benchmark_confusion_detailed_metrics_paired_tests.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-09_benchmark_confusion_detailed_metrics_paired_tests.jpg)

*Benchmark: confusion matrices, detailed metrics, paired McNemar tests with Holm adjustment and the Method B cross-validation note. Owner view.*

[![AI Research Lab: EXP-01 on SEntFiN E2 (sensitivity)](../assets/screenshots/r1/FAIRLab_R1.0_07-12_benchmark_exp01_e2_sensitivity.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-12_benchmark_exp01_e2_sensitivity.jpg)

*Benchmark with the evaluation population switched to SEntFiN E2, unanimous multi-entity headlines (sensitivity, n = 1,588). Owner view.*

**Method B cross-validation.** The official EXP-01 Method B artefact and its cross-validation report are not in the Academic PROD model store. The Benchmark therefore shows "not available in this environment" for this figure. The in-domain nested cross-validation macro-F1 is 0.7357 (SD 0.0113) on Financial PhraseBank. It is not comparable with the SEntFiN E1 result (0.473). The binding is kept for R1.0: no restore, retraining or rebinding.

## Experiments

[![AI Research Lab: research contributions, preset and experiment workflow](../assets/screenshots/r1/FAIRLab_R1.0_07-13_experiments_contributions_preset_workflow.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-13_experiments_contributions_preset_workflow.jpg)

*Experiments: the four research contributions, the approved preset and the exploratory experiment workflow. Owner view. Exploratory runs are never official results.*

## Research Results

[![AI Research Lab: EXP-01 description](../assets/screenshots/r1/FAIRLab_R1.0_07-16_research_results_exp01_description.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-16_research_results_exp01_description.jpg)

*Research Results, EXP-01 Comparative NLP / ML / DL Evaluation: objective, methodology, dataset, execution and verification status. Owner view.*

[![AI Research Lab: EXP-01 key results and limitations](../assets/screenshots/r1/FAIRLab_R1.0_07-17_research_results_exp01_experiment_key_results_limitations.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-17_research_results_exp01_experiment_key_results_limitations.jpg)

*Research Results, EXP-01: official experiment record, key results, academic exports and limitations. Owner view.*

[![AI Research Lab: EXP-02 market reaction by method](../assets/screenshots/r1/FAIRLab_R1.0_07-19_research_results_exp02_market_reaction_by_method.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-19_research_results_exp02_market_reaction_by_method.jpg)

*Research Results, EXP-02 News Market Reaction: median return per window and direction agreement by method (60 min). Owner view.*

[![AI Research Lab: EXT-01 description](../assets/screenshots/r1/FAIRLab_R1.0_07-21_research_results_ext01_description.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-21_research_results_ext01_description.jpg)

*Research Results, EXT-01 Pre/Post Event Analysis (supplementary research). Owner view; in the app, EXT views are Owner only.*

[![AI Research Lab: EXT-02 description](../assets/screenshots/r1/FAIRLab_R1.0_07-26_research_results_ext02_description.jpg)](../assets/screenshots/r1/FAIRLab_R1.0_07-26_research_results_ext02_description.jpg)

*Research Results, EXT-02 Historical Technical Context (supplementary research, six case studies). Owner view; in the app, EXT views are Owner only.*

**Publication.** EXP-01 and EXP-02 are published interactively in the Academic Evaluator application. EXT-01 and EXT-02 were executed and independently verified. They are supplementary research and documented separately in FAIRLab-Academic ([EXT-01](../05_results/EXT-01_RESULTS.md), [EXT-02](../05_results/EXT-02_RESULTS.md)). Their detailed results are not published in the Evaluator application; the Owner retains authorised access.

**Read more:** [Requirements](../02_requirements/REQUIREMENTS_ENGINEERING.md), [Software architecture](../03_architecture/SOFTWARE_ARCHITECTURE.md), [AI methods](../11_methods/README.md), [EXP-01](../05_results/EXP-01_RESULTS.md), [EXP-02](../05_results/EXP-02_RESULTS.md).
