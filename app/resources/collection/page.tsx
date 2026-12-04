import type { Metadata } from "next"

import {
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Collection — PromptShield AI",
    description:
        "Verified dataset record counts for PromptShield AI corpora, splits, and benchmark collections.",
}

const datasetCounts = [
    {
        dataset: "mpdd_clean.csv",
        category: "Prompt Security",
        count: "39,116",
    },
    {
        dataset: "security_risk_dataset.csv",
        category: "Application Risk (15 labels)",
        count: "296",
    },
    {
        dataset: "web_security_payloads.csv",
        category: "Web Payloads (reference)",
        count: "500",
    },
    {
        dataset: "web_security_payloads_clean.json",
        category: "Web Payloads (raw JSON)",
        count: "505",
    },
    {
        dataset: "dev_prompt_requirements.csv",
        category: "Implementation Scope (raw source)",
        count: "1,000",
    },
    {
        dataset: "implementation_scope_cleaned.csv",
        category: "Implementation Scope (cleaned)",
        count: "869",
    },
    {
        dataset: "data/splits/train.csv",
        category: "Implementation Scope Train Split",
        count: "609",
    },
    {
        dataset: "data/splits/val.csv",
        category: "Implementation Scope Validation Split",
        count: "129",
    },
    {
        dataset: "data/splits/test.csv",
        category: "Implementation Scope Test Split",
        count: "131",
    },
    {
        dataset: "implementation_scope_batch_01_clean.csv",
        category: "Scope V2 Corpus A Expansion",
        count: "50",
    },
    {
        dataset: "auth_integration_clean.csv",
        category: "Scope V2 Corpus B Expansion",
        count: "1,000",
    },
    {
        dataset: "independent_eval_dataset.csv",
        category: "Scope Independent Eval",
        count: "36",
    },
    {
        dataset: "task_classifier_staged_train.csv",
        category: "Task Classifier Staged Train",
        count: "771",
    },
    {
        dataset: "task_classifier_v5_expansion_215.csv",
        category: "Task Classifier V5 Candidate (pending review)",
        count: "215",
    },
    {
        dataset: "task_classifier_independent_eval_180.csv",
        category: "Task Classifier Independent Eval (pending review)",
        count: "180",
    },
    {
        dataset: "owasp_llm_top10_samples.json",
        category: "OWASP Top 10 Reference",
        count: "10",
    },
    {
        dataset: "benchmark_evaluation_suite.json",
        category: "Golden Benchmark Suite",
        count: "30",
    },
]

export default function CollectionPage() {
    return (
        <DocPage
            category="Resources"
            title="Collection"
            summary="Verified dataset counts across PromptShield AI training, evaluation, and reference collections."
        >
            <DocSection title="Dataset Counts">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Dataset</th>
                                <th className="px-4 py-3">Scope</th>
                                <th className="px-4 py-3 text-right">
                                    Record Count
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {datasetCounts.map((item) => (
                                <tr key={item.dataset}>
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {item.dataset}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {item.category}
                                    </td>
                                    <td className="px-4 py-2.5 text-right font-mono text-xs font-medium text-foreground tabular-nums">
                                        {item.count}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>
        </DocPage>
    )
}
