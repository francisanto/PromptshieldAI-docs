import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { DocTableWrapper } from "../components/docs/doc-page"
import { SIDEBAR_SECTIONS } from "../lib/navigation"

export const metadata: Metadata = {
    title: "PromptShield AI — Project Documentation",
    description:
        "Official engineering documentation, architecture, datasets, and research evaluation for Guardvane / PromptShield AI.",
}

const projectFacts = [
    {
        label: "Execution Model",
        value: "100% Local Offline",
        note: "Zero outbound calls to external LLM APIs",
    },
    {
        label: "Backend Interfaces",
        value: "7 FastAPI Routes · 2 CLIs",
        note: "main.py (v1.2.0), cli.py, workflow_cli.py",
    },
    {
        label: "Comparison Registry",
        value: "24 Models · 4 IDEs · 4 Builders",
        note: "Audited 2026-12-02 across 55 total models",
    },
]

const methodologyPhases = [
    {
        phase: "1. Pre-Execution Screening",
        stages: "Stages 1–3",
        modules:
            "sensitive_data_detector.py, prompt_security_analyzer.py, prompt_analyzer.py",
        summary:
            "Scans for 9 credential/secret patterns, runs binary prompt security classification, and evaluates 15 multi-label architectural risks with >35-word segmentation and declared-control extraction.",
    },
    {
        phase: "2. Task & Scope Understanding",
        stages: "Stages 4–6",
        modules:
            "task_classifier.py, implementation_scope_predictor.py, feature_extractor.py",
        summary:
            "Classifies the engineering task across 6 canonical categories / 10 subdomains and predicts primary implementation scope, 6 calibrated binary requirements, and complexity cues.",
    },
    {
        phase: "3. Multi-Criteria Comparison",
        stages: "Stage 7",
        modules:
            "engine.py, suitability.py, ranker.py, tokenizer_adapters.py, cost_calculator.py",
        summary:
            "Ranks active foundation models, IDE assistants, and AI app builders in strict category isolation via WSM or TOPSIS without fabricating third-party benchmark scores.",
    },
    {
        phase: "4. Deterministic Hardening",
        stages: "Stages 8–10",
        modules: "prompt_optimizer.py, workflow_orchestrator.py",
        summary:
            "Rewrites secrets to os.environ.get(...), injects targeted security controls, checks optional model token budgets, and re-runs analysis to compute before/after deltas.",
    },
]

const evaluationHighlights = [
    {
        subsystem: "Application Risk (v1)",
        dataset: "security_risk_dataset.csv (N = 60 test)",
        metric: "Hamming Acc / Micro F1",
        value: "96.56% / 83.24%",
        barPct: 83.24,
        detail: "Exact Match 73.33%; Hamming Loss 0.0344",
    },
    {
        subsystem: "Task Classifier (v1 default)",
        dataset: "TASK_DATASET frozen (N = 48 test)",
        metric: "Test Acc / Macro F1",
        value: "77.08% / 76.37%",
        barPct: 77.08,
        detail: "Trained on 192 original rows",
    },
    {
        subsystem: "Task Classifier (v4 opt-in)",
        dataset: "TASK_DATASET frozen (N = 48 test)",
        metric: "Test Acc / Macro F1",
        value: "83.33% / 82.85%",
        barPct: 83.33,
        detail: "771 staged train rows; 5-fold CV 91.18% ± 1.74%",
    },
    {
        subsystem: "Implementation Scope (v1)",
        dataset: "StratifiedGroupKFold (N = 131 test)",
        metric: "primary_scope Acc / W-F1",
        value: "85.50% / 81.68%",
        barPct: 85.5,
        detail: "frontend_required 95.42%, backend 90.08%, api 91.60%",
    },
    {
        subsystem: "Automated Verification",
        dataset: "Safe pytest suite (dev @ af244a1)",
        metric: "Tests Passed",
        value: "203 / 203 (1 deselected)",
        barPct: 100,
        detail: "Golden Benchmark Suite: 30/30 conformance & stability",
    },
]

const sectionDescriptions: Record<string, string> = {
    Introduction:
        "Project scope, motivation, core security challenges, and end-to-end orchestration design.",
    Engineering:
        "Backend modules, FastAPI/CLI contracts, classical ML artifacts, labeling policy, and corpus audits.",
    "Research & Results":
        "Master train/test metrics, Prompt Injection evaluation, CV protocols, and test verification.",
    Resources:
        "Repository artifact inventory, academic citations, verified links, and publication boundaries.",
}

export default function HomePage() {
    return (
        <div className="mx-auto max-w-4xl">
            {/* 1. Project Introduction */}
            <header className="border-b border-border pb-8">
                <p className="mb-2.5 font-mono text-xs font-medium tracking-wider text-primary uppercase">
                    Final Project Documentation · Guardvane / PromptShield AI
                </p>

                <h1 className="font-serif text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl">
                    Local Prompt Security, Architectural Risk Analysis, and
                    Multi-Criteria Model Selection
                </h1>

                <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
                    Guardvane / PromptShield AI is an offline Python engineering
                    platform that analyzes developer prompts prior to execution.
                    It integrates{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-foreground">
                        scikit-learn
                    </code>{" "}
                    TF-IDF classifiers, regex secret and control parsers, a
                    multi-criteria decision analysis (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-foreground">
                        WSM
                    </code>{" "}
                    /{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-foreground">
                        TOPSIS
                    </code>
                    ) comparison engine, and deterministic rule-based prompt
                    hardening—operating entirely locally with zero outbound calls
                    to external LLM provider APIs.
                </p>

                <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3">
                    {projectFacts.map((fact) => (
                        <div key={fact.label}>
                            <dt className="font-mono text-[11px] font-medium tracking-wider text-muted uppercase">
                                {fact.label}
                            </dt>
                            <dd className="mt-1 text-sm font-semibold text-foreground">
                                {fact.value}
                            </dd>
                            <dd className="mt-0.5 text-xs text-muted">
                                {fact.note}
                            </dd>
                        </div>
                    ))}
                </dl>
            </header>

            <div className="divide-y divide-border">
                {/* 2. Problem Statement */}
                <section id="problem" className="py-8">
                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                            Problem Statement
                        </h2>
                        <Link
                            href="/problem-statement"
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-hover"
                        >
                            Detailed analysis
                            <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                    </div>

                    <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                        Natural-language engineering prompts sent directly to
                        external AI tools frequently contain embedded API
                        credentials, adversarial instruction-override payloads,
                        or underspecified functional requirements that imply
                        architectural vulnerabilities (such as SQL injection,
                        cross-site scripting, SSRF, or path traversal) without
                        declaring defensive controls. At the same time,
                        selecting among foundation models, IDE coding
                        assistants, and AI app builders without local scope
                        classification or transparent token/cost heuristics
                        creates opaque engineering trade-offs. Sending sensitive
                        prompts to cloud moderation services fails offline
                        confidentiality requirements.
                    </p>
                </section>

                {/* 3. Proposed Solution */}
                <section id="solution" className="py-8">
                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                            Proposed Solution
                        </h2>
                        <Link
                            href="/proposed-solution"
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-hover"
                        >
                            Full workflow specification
                            <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                    </div>

                    <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                        PromptShield AI routes every analysis through a unified
                        local orchestrator (
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-foreground">
                            analyzers/workflow_orchestrator.py::execute_unified_workflow()
                        </code>
                        ) exposed via FastAPI (7 endpoints) and two terminal
                        CLIs. Before any prompt leaves the workstation, the
                        platform redacts detected secrets, classifies prompt
                        security and 15 architectural risk surfaces, predicts
                        task type and implementation scope, ranks candidate tools
                        under explicit non-fabricated heuristics, hardens the
                        prompt deterministically, and re-analyzes the output to
                        verify risk and cost deltas.
                    </p>
                </section>

                {/* 4. System Methodology */}
                <section id="workflow" className="py-8">
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                            System Methodology
                        </h2>
                        <Link
                            href="/system-architecture"
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-hover"
                        >
                            System architecture
                            <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                    </div>

                    <DocTableWrapper>
                        <table className="w-full border-collapse text-left text-sm">
                            <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                                <tr>
                                    <th className="px-4 py-3">Phase</th>
                                    <th className="px-4 py-3">Pipeline</th>
                                    <th className="px-4 py-3">Core Modules</th>
                                    <th className="px-4 py-3">Method</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {methodologyPhases.map((item) => (
                                    <tr key={item.phase} className="align-top">
                                        <td className="px-4 py-3 font-medium whitespace-nowrap text-foreground">
                                            {item.phase}
                                        </td>
                                        <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-primary">
                                            {item.stages}
                                        </td>
                                        <td className="px-4 py-3 font-mono text-xs text-muted">
                                            {item.modules}
                                        </td>
                                        <td className="px-4 py-3 text-muted">
                                            {item.summary}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </DocTableWrapper>
                </section>

                {/* 5. Research and Evaluation Highlights */}
                <section id="evaluation" className="py-8">
                    <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                            Research &amp; Evaluation Highlights
                        </h2>
                        <div className="flex items-center gap-4">
                            <Link
                                href="/model-evaluation"
                                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-hover"
                            >
                                Model evaluation
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                            <Link
                                href="/experiments"
                                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-hover"
                            >
                                Experiments
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    <p className="mb-4 text-sm leading-relaxed text-muted">
                        Summary of verified held-out evaluation benchmarks and
                        automated verification records compiled from{" "}
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-foreground">
                            ml/results/
                        </code>
                        ,{" "}
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-foreground">
                            experiments/
                        </code>
                        , and{" "}
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-foreground">
                            pytest
                        </code>{" "}
                        runs.
                    </p>

                    <DocTableWrapper>
                        <table className="w-full border-collapse text-left text-sm">
                            <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                                <tr>
                                    <th className="px-4 py-3">
                                        Subsystem / Suite
                                    </th>
                                    <th className="px-4 py-3">Evaluation Set</th>
                                    <th className="px-4 py-3">Reported Metric</th>
                                    <th className="px-4 py-3">Result</th>
                                    <th className="px-4 py-3">Notes</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {evaluationHighlights.map((row) => (
                                    <tr key={row.subsystem} className="align-top">
                                        <td className="px-4 py-3 font-medium text-foreground">
                                            {row.subsystem}
                                        </td>
                                        <td className="px-4 py-3 font-mono text-xs text-muted">
                                            {row.dataset}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-muted">
                                            {row.metric}
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap">
                                            <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                                                {row.value}
                                            </span>
                                            <div
                                                aria-hidden="true"
                                                className="mt-1.5 h-1.5 w-24 overflow-hidden rounded-full bg-surface"
                                            >
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{
                                                        width: `${row.barPct}%`,
                                                    }}
                                                />
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-xs text-muted">
                                            {row.detail}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </DocTableWrapper>

                    <p className="mt-3 text-xs leading-relaxed text-muted">
                        Detailed Prompt Injection Detector (
                        <code className="rounded bg-surface px-1 py-0.5">
                            v2.1.0
                        </code>
                        ) evaluation results, confusion matrices, train/test
                        gaps, and open dataset review caveats are retained in{" "}
                        <Link
                            href="/model-evaluation"
                            className="font-medium text-primary underline underline-offset-4"
                        >
                            Model Evaluation
                        </Link>
                        .
                    </p>
                </section>

                {/* 6. Documentation Entry Points */}
                <section id="entry-points" className="pt-8">
                    <h2 className="mb-2 font-serif text-2xl font-medium tracking-tight text-foreground">
                        Documentation Entry Points
                    </h2>
                    <p className="mb-6 text-sm text-muted">
                        Navigate directly to technical specifications, dataset
                        audits, evaluation records, and project resources.
                    </p>

                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                        {SIDEBAR_SECTIONS.map((section) => (
                            <div
                                key={section.title}
                                className="border-t border-border pt-4"
                            >
                                <h3 className="font-mono text-xs font-medium tracking-wider text-primary uppercase">
                                    {section.title}
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                                    {sectionDescriptions[section.title]}
                                </p>

                                <ul className="mt-3 space-y-1.5">
                                    {section.items.map((item) => (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
                                            >
                                                <span>{item.title}</span>
                                                <ArrowRight
                                                    size={13}
                                                    className="text-muted"
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}
