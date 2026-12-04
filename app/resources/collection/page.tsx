import type { Metadata } from "next"
import Link from "next/link"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Collection — PromptShield AI",
    description:
        "Centralized inventory of PromptShield AI technical documentation, pipeline records, dataset manifests, evaluation JSON artifacts, and supporting repository documents.",
}

const markdownReports = [
    {
        file: "docs/index.md",
        category: "Overview",
        coverage:
            "Platform scope, local backend Quick Start, documentation index, and current baseline subsystem status.",
        route: "/",
        routeLabel: "Project Overview",
    },
    {
        file: "docs/architecture/SYSTEM_ARCHITECTURE.md",
        category: "Architecture",
        coverage:
            "Repository directory layout, 10-stage execute_unified_workflow() pipeline, active vs. legacy models, and technical debt.",
        route: "/system-architecture",
        routeLabel: "System Architecture",
    },
    {
        file: "docs/architecture/API_AND_CLI_REFERENCE.md",
        category: "Architecture",
        coverage:
            "All 7 FastAPI v1.2.0 endpoints, Pydantic request schemas, cli.py options 0–8, workflow_cli.py, and env precedence.",
        route: "/system-architecture",
        routeLabel: "System Architecture",
    },
    {
        file: "docs/architecture/MODEL_COMPARISON_ENGINE.md",
        category: "Architecture",
        coverage:
            "Registry (55 foundation models, 4 IDEs, 4 app builders), per-provider offline tokenizers, cost calculator, WSM & TOPSIS.",
        route: "/system-architecture",
        routeLabel: "System Architecture",
    },
    {
        file: "docs/datasets/DATASETS_AND_LICENSING.md",
        category: "Datasets",
        coverage:
            "Corpus inventory, SHA-256 provenance, multi-licensing policy, excluded third-party corpora, limitations, and BibTeX.",
        route: "/datasets",
        routeLabel: "Datasets",
    },
    {
        file: "docs/datasets/SECURITY_LABELING_AND_DATA_AUDITS.md",
        category: "Datasets",
        coverage:
            "15-risk architectural labeling rubric, Scope 1,000-to-869 reconciliation, prompt families, and MPDD/PathTraversal audits.",
        route: "/datasets",
        routeLabel: "Datasets",
    },
    {
        file: "docs/results/PRODUCTION_MODEL_EVALUATION.md",
        category: "Evaluation",
        coverage:
            "Master train vs. test table, Prompt Injection confusion matrix, Application Risk per-label F1, and Scope V1 breakdown.",
        route: "/model-evaluation",
        routeLabel: "Model Evaluation",
    },
    {
        file: "docs/results/EXPERIMENTAL_BENCHMARKS.md",
        category: "Experiments",
        coverage:
            "Task Classifier v1–v4 CV/speed/test benchmarks, McNemar uncertainty, and Implementation Scope v1 vs. v2 comparison.",
        route: "/experiments",
        routeLabel: "Experiments",
    },
    {
        file: "docs/results/VERIFICATION_AND_TEST_RESULTS.md",
        category: "Verification",
        coverage:
            "Safe pytest suite (203 passed, 1 deselected), 30-case golden benchmark suite, and 5 open readiness gates.",
        route: "/model-evaluation",
        routeLabel: "Model Evaluation",
    },
]

const datasetAndReviewArtifacts = [
    {
        artifact: "data/clean/mpdd_clean.csv",
        records: "39,116 rows",
        purpose: "Cleaned binary prompt security corpus (Prompt, isMalicious).",
    },
    {
        artifact: "data/raw/security_risk_dataset.csv",
        records: "296 rows",
        purpose: "Multi-label 15-risk architectural application security dataset.",
    },
    {
        artifact: "data/clean/implementation_scope_cleaned.csv",
        records: "869 rows",
        purpose: "Audited Implementation Scope corpus filtered from 1,000 raw records.",
    },
    {
        artifact: "data/splits/{train,val,test}.csv & prompt_families.csv",
        records: "609 / 129 / 131",
        purpose: "Leakage-safe StratifiedGroupKFold splits across 813 prompt-family groups.",
    },
    {
        artifact: "data/review/mpdd_label_corrections.csv",
        records: "3,283 rows",
        purpose: "Index + SHA-256 prefix MPDD label repair annotations (163 medium-confidence pending).",
    },
    {
        artifact: "data/review/path_traversal_examples.csv",
        records: "25 rows",
        purpose: "Pending schema-aligned patch for Application Risk path_traversal.",
    },
    {
        artifact: "data/manifests/dataset_manifest.json",
        records: "Manifest",
        purpose: "Corpus provenance metadata (note: lists legacy num_records=11 for golden suite).",
    },
    {
        artifact: "tests/data/benchmark_evaluation_suite.json",
        records: "30 cases",
        purpose: "Golden security conformance and WSM/TOPSIS ranking stability suite.",
    },
]

const evaluationArtifacts = [
    {
        path: "ml/results/all_models_train_test_audit.json",
        contents: "Cross-model train vs. held-out test metrics audit.",
    },
    {
        path: "ml/results/prompt_security_metrics.json",
        contents: "MPDD v2.1.0 precision, recall, F1, ROC-AUC, and confusion matrix.",
    },
    {
        path: "ml/results/application_risk_metrics.json",
        contents: "Application Risk v1 exact match, Hamming loss, and per-label metrics.",
    },
    {
        path: "ml/results/task_classifier_metrics.json",
        contents: "Task Classifier v1 frozen test set (N=48) per-class evaluation.",
    },
    {
        path: "ml/results/complexity_metrics.json",
        contents: "Legacy Complexity v2.0.0 metrics (unused at runtime).",
    },
    {
        path: "ml/results/unified_evaluation_summary.json",
        contents: "Consolidated golden suite output (30/30 conformance & stability).",
    },
    {
        path: "experiments/implementation_scope/v1/test_evaluation_metrics.json",
        contents: "Scope Predictor V1 metrics across all 10 heads on test.csv (N=131).",
    },
]

const supportingFiles = [
    {
        file: "README.md",
        location: "PromptshieldAI-docs (this repository)",
        role: "Root documentation index and subsystem baseline status table.",
    },
    {
        file: "mkdocs.yml & requirements.txt",
        location: "PromptshieldAI-docs (this repository)",
        role: "MkDocs Material reference configuration and Python docs dependencies.",
    },
    {
        file: "package.json & next.config.mjs",
        location: "PromptshieldAI-docs (this repository)",
        role: "Next.js 16 / Tailwind CSS v4 frontend documentation web configuration.",
    },
]

export default function CollectionPage() {
    return (
        <DocPage
            category="Resources"
            title="Collection"
            summary="Centralized index of technical reports, dataset manifests, evaluation records, and supporting project materials."
        >
            <DocSection title="Technical Reports & Markdown Documentation">
                <p>
                    All canonical Markdown specifications live in{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        docs/
                    </code>{" "}
                    and are preserved unmodified alongside this web
                    documentation interface.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Source Document</th>
                                <th className="px-4 py-3">Category</th>
                                <th className="px-4 py-3">Coverage</th>
                                <th className="px-4 py-3">Web Section</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {markdownReports.map((item) => (
                                <tr key={item.file} className="align-top">
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {item.file}
                                    </td>
                                    <td className="px-4 py-2.5 text-xs font-medium text-foreground">
                                        {item.category}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {item.coverage}
                                    </td>
                                    <td className="px-4 py-2.5 whitespace-nowrap">
                                        <Link
                                            href={item.route}
                                            className="text-xs font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                                        >
                                            {item.routeLabel}
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Architecture Diagram & Pipeline Documentation">
                <p className="text-muted">
                    The 10-stage workflow architecture (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        analyzers/workflow_orchestrator.py::execute_unified_workflow()
                    </code>
                    ) is documented in ASCII pipeline form inside{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        docs/architecture/SYSTEM_ARCHITECTURE.md
                    </code>{" "}
                    and summarized in{" "}
                    <Link
                        href="/proposed-solution"
                        className="font-medium text-primary underline underline-offset-4"
                    >
                        Proposed Solution
                    </Link>{" "}
                    and{" "}
                    <Link
                        href="/system-architecture"
                        className="font-medium text-primary underline underline-offset-4"
                    >
                        System Architecture
                    </Link>
                    .
                </p>

                <DocCallout label="Diagram Asset Status">
                    No standalone image-based architecture diagram files (such
                    as <code className="rounded bg-surface px-1 py-0.5 text-xs">.png</code>{" "}
                    or <code className="rounded bg-surface px-1 py-0.5 text-xs">.svg</code>{" "}
                    exports) are stored in this repository.
                </DocCallout>
            </DocSection>

            <DocSection title="Dataset Artifacts & Audit Queues (Backend Repository)">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Artifact Path</th>
                                <th className="px-4 py-3">Size / Count</th>
                                <th className="px-4 py-3">Role</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {datasetAndReviewArtifacts.map((item) => (
                                <tr key={item.artifact} className="align-top">
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {item.artifact}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap">
                                        {item.records}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {item.purpose}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Evaluation Reports & Experimental JSON Records">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Result File</th>
                                <th className="px-4 py-3">Recorded Scope</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {evaluationArtifacts.map((item) => (
                                <tr key={item.path} className="align-top">
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {item.path}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {item.contents}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Supporting Project Configuration">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">File</th>
                                <th className="px-4 py-3">Location</th>
                                <th className="px-4 py-3">Purpose</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {supportingFiles.map((item) => (
                                <tr key={item.file} className="align-top">
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {item.file}
                                    </td>
                                    <td className="px-4 py-2.5 text-xs text-muted">
                                        {item.location}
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
        </DocPage>
    )
}
