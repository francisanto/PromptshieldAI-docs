import type { Metadata } from "next"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "References — PromptShield AI",
    description:
        "Verified academic papers, dataset citations, security taxonomies, and statistical methods documented in PromptShield AI.",
}

const academicAndDatasetCitations = [
    {
        key: "hassan2025bagel",
        type: "Academic Preprint",
        citation:
            "Hassan, S. A., Ni, T., Qazi, Z. A., & Canini, M. (2025). Efficient and Adaptable Detection of Malicious LLM Prompts via Bootstrap Aggregation. arXiv preprint arXiv:2602.08062.",
    },
    {
        key: "jebbar2024mpdd",
        type: "Dataset Citation",
        citation:
            "Jebbar, M. A. (2024). Malicious Prompt Detection Dataset (MPDD). Kaggle (mohammedaminejebbar/malicious-prompt-detection-dataset-mpdd).",
    },
    {
        key: "promptshield2026",
        type: "Dataset Citation",
        citation:
            "PromptShield AI Team (2026). PromptShield AI: Architectural Security Risks and Evaluated Prompt Safeguards Benchmark. Kaggle (promptshield/promptshield-security-benchmark).",
    },
]

const technicalReferences = [
    {
        source: "OWASP Top 10 for LLM Applications",
        usage: "Threat taxonomy (LLM01–LLM10) mapped to 10 synthetic illustrative reference items in data/external/owasp_llm_top10_samples.json (CC BY-SA 4.0).",
    },
    {
        source: "OWASP Testing Guides & Exploit-DB",
        usage: "Basis for offline reference corpus data/clean/web_security_payloads.csv (500 rows across sqli, xss, csrf, ssrf, cmdinj; excluded from redistribution).",
    },
    {
        source: "Adaption Labs Developer Prompts",
        usage: "Raw source export (data/raw/dev_prompt_requirements.csv, 1,000 rows) reconciled to 869 clean records for Implementation Scope prediction.",
    },
    {
        source: "Multi-Criteria Decision Analysis (WSM & TOPSIS)",
        usage: "Weighted Sum Model and TOPSIS ranking methods implemented in analyzers/model_comparison/ranker.py across foundation models, IDEs, and app builders.",
    },
    {
        source: "Tokenization & Statistical Validation Tooling",
        usage: "tiktoken (o200k_base / cl100k_base) for OpenAI exact counts; scikit-learn TF-IDF, LogisticRegression, OneVsRestClassifier, StratifiedGroupKFold; Wilson 95% CI and exact McNemar test.",
    },
]

const bibtexEntries = `@misc{promptshield2026,
  author = {PromptShield AI Team},
  title = {PromptShield AI: Architectural Security Risks and Evaluated Prompt Safeguards Benchmark},
  year = {2026},
  publisher = {Kaggle},
  howpublished = {\\url{https://www.kaggle.com/datasets/promptshield/promptshield-security-benchmark}},
  note = {Curated multi-label architectural security risk corpus and MPDD label repair annotations}
}

@misc{jebbar2024mpdd,
  author = {Jebbar, Mohammed Amine},
  title = {Malicious Prompt Detection Dataset (MPDD)},
  year = {2024},
  publisher = {Kaggle},
  howpublished = {\\url{https://www.kaggle.com/datasets/mohammedaminejebbar/malicious-prompt-detection-dataset-mpdd}}
}

@article{hassan2025bagel,
  title = {Efficient and Adaptable Detection of Malicious LLM Prompts via Bootstrap Aggregation},
  author = {Hassan, Shayan Ali and Ni, Tao and Qazi, Zafar Ayyub and Canini, Marco},
  journal = {arXiv preprint arXiv:2602.08062},
  year = {2025}
}`

export default function ReferencesPage() {
    return (
        <DocPage
            category="Resources"
            title="References"
            summary="Academic papers, dataset citations, security standards, and technical methodologies verified in the repository documentation."
        >
            <DocSection title="Academic & Dataset Citations">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">BibTeX Key</th>
                                <th className="px-4 py-3">Type</th>
                                <th className="px-4 py-3">Citation</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {academicAndDatasetCitations.map((item) => (
                                <tr key={item.key} className="align-top">
                                    <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-primary">
                                        {item.key}
                                    </td>
                                    <td className="px-4 py-3 text-xs font-medium whitespace-nowrap text-foreground">
                                        {item.type}
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {item.citation}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Technical & Security Framework References">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Reference</th>
                                <th className="px-4 py-3">Usage in PromptShield AI</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {technicalReferences.map((item) => (
                                <tr key={item.source} className="align-top">
                                    <td className="px-4 py-3 font-medium text-foreground">
                                        {item.source}
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {item.usage}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="BibTeX Entries (docs/datasets/DATASETS_AND_LICENSING.md)">
                <pre className="overflow-x-auto rounded-md border border-border bg-surface-subtle p-4 font-mono text-xs leading-relaxed text-foreground">
                    <code>{bibtexEntries}</code>
                </pre>

                <DocCallout label="Annotation Methodology Note">
                    As documented in{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        docs/datasets/DATASETS_AND_LICENSING.md
                    </code>
                    , curated internal datasets do not include a formal
                    multi-annotator inter-rater reliability study (such as
                    Fleiss&apos; Kappa).
                </DocCallout>
            </DocSection>
        </DocPage>
    )
}
