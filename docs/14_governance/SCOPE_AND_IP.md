# Academic Scope and Intellectual Property

FAIRLab-Academic is the dedicated academic research repository of FAIRLab (Financial AI Research Laboratory), an independently developed financial artificial intelligence platform with a long-term commercial development perspective.

This repository provides selected original source code excerpts, scientific documentation, experimental configurations, research findings and application screenshots relevant to the academic investigation.

The disclosed source code focuses on the machine learning, deep learning, data preprocessing and statistical evaluation methods examined in the academic project.

The complete FAIRLab platform, including its proprietary algorithms, financial intelligence components, software architecture, orchestration mechanisms and operational infrastructure, is maintained in a separate private repository and is not distributed as part of this academic submission.

This separation is intentional and serves to protect intellectual property while maintaining transparency regarding the scientific methodology, implementation and experimental findings.

Consequently, this repository is intended for academic inspection and scientific evaluation rather than standalone execution of the complete FAIRLab platform. The limitations of independent reproducibility are explicitly documented.

Additional verification and demonstration of the original application may be arranged through controlled access to the corresponding academic release.

Access to this repository is provided exclusively for authorized academic evaluation. All rights to proprietary software remain reserved, without prejudice to applicable third-party licences.

> **Status note on the section above (owner-mandated text, decision D-076, reproduced unchanged).** The present documentation set contains **no source code excerpts**. It contains unmodified screenshots of FAIRLab Release 1.0 (see the [screenshot register](SCREENSHOT_REGISTER.md)). Approved, non-proprietary source excerpts are to be added only after separate approval and verification. Until then, the statements on source excerpts describe the intended content of the release, not the content of this documentation set. Controlled access to the academic release is provided through the operational [FAIRLab Research Portal](https://fairlab.georgottowagner.com) with authenticated access.


## Intentionally excluded content, and why

| Excluded | Reason |
|---|---|
| FAIRLab platform source code, configuration and operational infrastructure | Proprietary software of the owner; protected by the two-repository governance (D-076). Purpose, interfaces and behaviour are described at the level of requirements and architecture only. |
| FinTechAdvisor (FTA) source code, including the rule engine evaluated as Method A and the reused technical-analysis engines | The author's own earlier, private software (prior work). Reused within FAIRLab under the owner's authorisation (D-052); it is identified and cited as prior work and is not a contribution of this project. |
| Market-reaction implementation | Proprietary implementation; the methodology, definitions and formulas are documented in full (`04_methodology/`). |
| Dataset texts: Financial PhraseBank sentences, SEntFiN headlines, the Bitcoin news headlines and article content | Third-party licences and rights: FPB is licensed CC BY-NC-SA 3.0; the SEntFiN repository is MIT-licensed, but the headline texts remain © their publishers; the Bitcoin headlines are © their publishers. The owner's policy is stricter than the licences and excludes any redistribution of dataset text (protocol §4; D-073, D-076). Datasets are identified by pinned revisions and checksums instead. |
| Model weights (FinBERT) and the trained Method B artefact | FinBERT is licensed CC BY-NC-SA 4.0 per its model card; the Method B artefact is a derivative of FPB. Neither is redistributed (protocol §4). |
| Item-level predictions and records | Aggregate results only; item-level data are tied to licensed or publisher-owned texts. |
| Exploratory and development results | Never reported as results (protocol §13). Their existence and chronology are disclosed (`01_research/`). |
| Credentials, account details, network and host details, internal identifiers of the runtime environment | Security. |
| Internal coordination records | Not scientific content. Decisions are cited by their identifiers (D-nnn) only. |
