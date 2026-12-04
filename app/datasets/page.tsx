import type { Metadata } from "next"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Datasets — PromptShield AI",
    description:
        "Corpus inventory, SHA-256 provenance, multi-licensing policy, Scope 1,000-to-869 reconciliation, data audits, and documented limitations.",
}

const corpusInventory = [
    {
        dir: "data/clean/",
        artifact: "mpdd_clean.csv",
        rows: "39,116",
        role: "Binary prompt security corpus (Prompt, isMalicious); consumed by train_prompt_security_model.py & benchmark tests.",
        sha: "f9703958c2ed5e07",
    },
    {
        dir: "data/raw/",
        artifact: "security_risk_dataset.csv",
        rows: "296",
        role: "Multi-label 15-risk application security corpus; consumed by train_security_model.py & end-to-end tests.",
        sha: "939bcb1a88983961",
    },
    {
        dir: "data/clean/",
        artifact: "web_security_payloads.csv",
        rows: "500",
        role: "Structured web payloads (sqli, xss, csrf, ssrf, cmdinj); offline reference only, unlinked to runtime ML.",
        sha: "825fd9927e09a7e1",
    },
    {
        dir: "data/raw/",
        artifact: "web_security_payloads_clean.json",
        rows: "505",
        role: "Raw JSON payload corpus prior to CSV extraction.",
        sha: "d9b85c6a665a4fef",
    },
    {
        dir: "data/raw/",
        artifact: "dev_prompt_requirements.csv",
        rows: "1,000",
        role: "Raw Adaption Labs developer prompts source export.",
        sha: "d33644f8eebbacb9",
    },
    {
        dir: "data/clean/",
        artifact: "implementation_scope_cleaned.csv",
        rows: "869",
        role: "Audited clean scope records derived from raw 1,000.",
        sha: "fc0e0bb4f2125251",
    },
    {
        dir: "data/splits/",
        artifact: "train.csv / val.csv / test.csv",
        rows: "609 / 129 / 131",
        role: "Leakage-safe StratifiedGroupKFold scope partitions (prompt_families.csv).",
        sha: "a4f28ce7 / 70f24d96 / 3790b11a",
    },
    {
        dir: "data/clean/",
        artifact: "implementation_scope_batch_01_clean.csv",
        rows: "50",
        role: "Synthetic minority scope expansion used in Scope V2 Corpus A.",
        sha: "5d70279856bb7d2b",
    },
    {
        dir: "data/clean/",
        artifact: "auth_integration_clean.csv",
        rows: "1,000",
        role: "Templated auth/integration expansion used in Scope V2 Corpus B.",
        sha: "9d46c36a722422f8",
    },
    {
        dir: "data/clean/",
        artifact: "independent_eval_dataset.csv",
        rows: "36",
        role: "Expert-curated scope evaluation set (currently unconsumed at runtime).",
        sha: "80f966e0f12bf89a",
    },
    {
        dir: "data/clean/staged/",
        artifact: "task_classifier_staged_train.csv",
        rows: "771",
        role: "192 original train + 579 validated synthetic rows (v2–v4 experiments).",
        sha: "57633f51c7fddf9d",
    },
    {
        dir: "data/incoming/",
        artifact: "task_classifier_v5_expansion_215.csv",
        rows: "215",
        role: "Candidate V5 incoming expansion pool (PENDING_HUMAN_REVIEW).",
        sha: "58e52e68406f9477",
    },
    {
        dir: "data/clean/",
        artifact: "task_classifier_independent_eval_180.csv",
        rows: "180",
        role: "Balanced 6x30 independent Task Classifier eval (PENDING_HUMAN_REVIEW).",
        sha: "e1f2734521d7158c",
    },
    {
        dir: "data/external/",
        artifact: "owasp_llm_top10_samples.json",
        rows: "10",
        role: "OWASP Top 10 for LLMs reference compliance items (reference only).",
        sha: "d5105fa5733ee2c9",
    },
    {
        dir: "tests/data/",
        artifact: "benchmark_evaluation_suite.json",
        rows: "30",
        role: "Golden security and model comparison conformance benchmark.",
        sha: "e2670d3d678b1bb2",
    },
]

const scopeReconciliation = [
    {
        set: "U",
        description: "Original source records",
        count: "1,000",
        notes: "Rows 0–999 (dev_prompt_requirements.csv)",
    },
    {
        set: "A",
        description: "Non-JSON completions",
        count: "20",
        notes: "4 intersect outliers E ({13, 119, 221, 946})",
    },
    {
        set: "B",
        description: "Schema mismatch (contentTypes)",
        count: "1",
        notes: "Row 82",
    },
    {
        set: "S",
        description: "Valid schema-compliant (U \\ (A ∪ B))",
        count: "979",
        notes: "Valid 16-key target schema",
    },
    {
        set: "C",
        description: "Structural inconsistencies",
        count: "69",
        notes: "Intersects D on 19 rows (full_stack with frontend_required=0)",
    },
    {
        set: "D",
        description: "Semantic review flags",
        count: "57",
        notes: "Domain contradictions (design_only / backend errors)",
    },
    {
        set: "E",
        description: "Outliers & pipeline leaks (>1,500 chars / harness leaks)",
        count: "7",
        notes: "3 schema-valid ({406, 804, 850})",
    },
    {
        set: "F_S",
        description: "Flagged inside S (C ∪ D ∪ (E ∩ S))",
        count: "110",
        notes: "69 + 57 + 3 - 19",
    },
    {
        set: "R_clean",
        description: "Cleaned dataset (implementation_scope_cleaned.csv)",
        count: "869",
        notes: "979 - 110; total excluded F_total = 131",
    },
]

const licenses = [
    {
        asset: "Application Security Risks (security_risk_dataset.csv & pending path_traversal_examples.csv)",
        curator: "PromptShield AI",
        license: "CC BY 4.0",
    },
    {
        asset: "MPDD Curated Label Patches (data/review/mpdd_label_corrections.csv, 3,283 rows)",
        curator: "PromptShield AI (index + SHA-256 prefix only; zero raw upstream prompt text)",
        license: "CC BY 4.0",
    },
    {
        asset: "Synthetic Sensitive-Data Benchmark",
        curator: "PromptShield AI (dummy tokens, RFC 2606 domains, fictional 555-01xx numbers)",
        license: "CC0 1.0 Public Domain",
    },
    {
        asset: "Golden Benchmark Suite (benchmark_evaluation_suite.json)",
        curator: "PromptShield AI",
        license: "CC BY 4.0",
    },
    {
        asset: "OWASP LLM Top 10 Reference (owasp_llm_top10_samples.json)",
        curator: "OWASP Foundation taxonomy + PromptShield AI synthetic vectors",
        license: "CC BY-SA 4.0",
    },
]

export default function DatasetsPage() {
    return (
        <DocPage
            category="Engineering"
            title="Datasets, Provenance & Audits"
            summary="Catalog, SHA-256 provenance, licensing boundaries, Implementation Scope split reconciliation, and verified dataset quality findings."
        >
            <DocSection title="Repository Dataset Inventory">
                <p>
                    Each dataset artifact is tracked with lifecycle directories,
                    exact row counts, and SHA-256 verification hashes (prefixes
                    shown below; full digests live in{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        docs/datasets/DATASETS_AND_LICENSING.md
                    </code>
                    ).
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Directory</th>
                                <th className="px-4 py-3">Artifact</th>
                                <th className="px-4 py-3">Rows</th>
                                <th className="px-4 py-3">SHA-256 Prefix</th>
                                <th className="px-4 py-3">Role &amp; Consumers</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {corpusInventory.map((item) => (
                                <tr key={item.artifact} className="align-top">
                                    <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap text-muted">
                                        {item.dir}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap text-primary">
                                        {item.artifact}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap">
                                        {item.rows}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap text-muted">
                                        {item.sha}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {item.role}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Implementation Scope Accounting (1,000 → 869)">
                <p>
                    Source records from{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        dev_prompt_requirements.csv
                    </code>{" "}
                    undergo deterministic schema, structural, semantic, and
                    outlier filtering before{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        StratifiedGroupKFold
                    </code>{" "}
                    partitioning.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Set</th>
                                <th className="px-4 py-3">Description</th>
                                <th className="px-4 py-3">Count</th>
                                <th className="px-4 py-3">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {scopeReconciliation.map((row) => (
                                <tr key={row.set} className="align-top">
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {row.set}
                                    </td>
                                    <td className="px-4 py-2.5 font-medium text-foreground">
                                        {row.description}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {row.count}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {row.notes}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <p className="text-muted">
                    Prompt family similarity clustering (normalized semantic +
                    character 3–5 gram similarity &ge; 0.48) identified{" "}
                    <strong className="font-medium text-foreground">
                        813 groups
                    </strong>{" "}
                    across 869 rows (797 singletons + 16 multi-member template
                    families totaling 72 rows).{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        StratifiedGroupKFold
                    </code>{" "}
                    yields 609 train (70.1%), 129 validation (14.8%), and 131
                    test rows (15.1%) with zero shared groups across any split
                    pair.
                </p>
            </DocSection>

            <DocSection title="Data Quality Audits & Remediation Queues">
                <ul className="list-disc space-y-2.5 pl-5 text-muted">
                    <li>
                        <strong className="font-medium text-foreground">
                            MPDD Corpus (39,116 rows):
                        </strong>{" "}
                        19,617 benign (50.15%) and 19,499 malicious (49.85%)
                        prompts with zero exact duplicates. Audits identified
                        3,283 semantic label-noise hits in Class 1 (2,896{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            ag_news_standard
                        </code>
                        , 223{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            stackoverflow_frontend_code
                        </code>
                        , and 163 medium-confidence security news summaries)
                        plus 4 normalized whitespace/case duplicate jailbreak
                        clusters crossing the train/test split.
                    </li>
                    <li>
                        <strong className="font-medium text-foreground">
                            Application Risk (296 rows):
                        </strong>{" "}
                        Historical relabeling left{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            path_traversal
                        </code>{" "}
                        with 0/296 positives. A 25-row review batch (
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            data/review/path_traversal_examples.csv
                        </code>
                        ) awaits human sign-off alongside rows 19 and 22.
                        Secondary metadata columns show 41.2–43.2% missing
                        values, so ML classifiers train on the text{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            prompt
                        </code>{" "}
                        column only.
                    </li>
                    <li>
                        <strong className="font-medium text-foreground">
                            Task Classifier Staged &amp; V5 Queue:
                        </strong>{" "}
                        Staged corpus holds 771 rows (192 original + 579
                        accepted synthetic). V5 expansion (215 rows) and
                        independent balanced eval (180 rows) remain gated under{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            PENDING_HUMAN_REVIEW
                        </code>
                        .
                    </li>
                </ul>
            </DocSection>

            <DocSection title="Multi-License Policy & Limitations">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Asset</th>
                                <th className="px-4 py-3">Provenance / Curator</th>
                                <th className="px-4 py-3">License</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {licenses.map((row) => (
                                <tr key={row.asset} className="align-top">
                                    <td className="px-4 py-2.5 font-medium text-foreground">
                                        {row.asset}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {row.curator}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap text-primary">
                                        {row.license}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <DocCallout label="Excluded Corpora & Limitations">
                    MPDD (Kaggle &quot;Other / Unknown&quot; license) and the
                    Web Security Payloads corpus (OWASP testing guides /
                    Exploit-DB) are excluded from third-party redistribution.
                    Curated internal datasets also lack a formal multi-annotator
                    Fleiss&apos; Kappa study and reflect synthetic templating
                    distributions.
                </DocCallout>
            </DocSection>
        </DocPage>
    )
}

