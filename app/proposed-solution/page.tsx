import type { Metadata } from "next"
import Link from "next/link"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Proposed Solution — PromptShield AI",
    description:
        "Unified 10-stage local workflow combining classical ML classification, multi-criteria model ranking, and deterministic prompt hardening.",
}

const pipelineStages = [
    {
        step: "01",
        stage: "Sensitive Data Scan",
        component: "analyzers/sensitive_data_detector.py",
        purpose:
            "Detects 9 secret patterns (OpenAI, Anthropic, Google, GitHub, AWS, JWT, private key headers, DB URIs, hardcoded passwords) and masks matches locally.",
    },
    {
        step: "02",
        stage: "Prompt Security",
        component: "analyzers/prompt_security_analyzer.py",
        purpose:
            "Runs the binary MPDD v2.1.0 TF-IDF + LogisticRegression classifier (threshold 0.50) to identify adversarial malice or jailbreak attempts.",
    },
    {
        step: "03",
        stage: "Application Risk Analysis",
        component: "analyzers/prompt_analyzer.py",
        purpose:
            "Combines the 15-label OvR classifier, >35-word segmentation, explicit control/negation extraction, cosmetic frontend scoping, and regex path_traversal rules.",
    },
    {
        step: "04",
        stage: "Task Classification",
        component: "analyzers/model_comparison/task_classifier.py",
        purpose:
            "Hybridizes TF-IDF + LogisticRegression (v1 default, v4 opt-in) with DOMAIN_PATTERNS across 6 canonical classes and 10 software engineering subdomains.",
    },
    {
        step: "05",
        stage: "Implementation Scope",
        component: "analyzers/implementation_scope_predictor.py",
        purpose:
            "Predicts primary_scope (6 classes), 6 calibrated binary requirement flags, and 3 secondary targets (v1 baseline default, v2 opt-in).",
    },
    {
        step: "06",
        stage: "Feature Extraction",
        component: "analyzers/model_comparison/feature_extractor.py",
        purpose:
            "Extracts token, structural, and complexity features consumed by suitability scoring and cost modeling.",
    },
    {
        step: "07",
        stage: "Multi-Category Comparison",
        component: "analyzers/model_comparison/engine.py",
        purpose:
            "Ranks foundation models, IDE assistants, and AI app builders in strict category isolation via WSM or TOPSIS without fabricating third-party benchmarks.",
    },
    {
        step: "08",
        stage: "Deterministic Hardening",
        component: "analyzers/prompt_optimizer.py",
        purpose:
            "Replaces inline secrets with os.environ.get(...), applies structural branches (educational, adversarial, software engineering), preserves controls, and checks token budgets.",
    },
    {
        step: "09",
        stage: "Post-Optimization Re-Analysis",
        component: "analyzers/workflow_orchestrator.py",
        purpose:
            "Re-runs analyze_prompt(optimized) and comparison_engine.compare_prompt(optimized) to verify security and suitability after rewriting.",
    },
    {
        step: "10",
        stage: "Before / After Deltas",
        component: "analyzers/workflow_orchestrator.py",
        purpose:
            "Reports token count deltas, estimated input/output cost changes, resolved risk counts, and ranking shift deltas.",
    },
]

export default function ProposedSolutionPage() {
    return (
        <DocPage
            category="Introduction"
            title="Proposed Solution"
            summary="A single local orchestration backbone unifying security inspection, implementation scope prediction, multi-criteria model ranking, and deterministic prompt hardening."
        >
            <DocSection title="Unified Local Architecture">
                <p>
                    Guardvane / PromptShield AI integrates classical{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        scikit-learn
                    </code>{" "}
                    TF-IDF classifiers, deterministic security and control
                    parsers, a multi-criteria decision analysis (MCDM) ranking
                    engine (<code className="rounded bg-surface px-1.5 py-0.5 text-xs">WSM</code>{" "}
                    / <code className="rounded bg-surface px-1.5 py-0.5 text-xs">TOPSIS</code>),
                    and a rule-based prompt hardening engine inside one offline
                    Python service.
                </p>

                <p>
                    All entrypoints—including FastAPI endpoints (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        POST /workflow
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        POST /optimize
                    </code>
                    ), the main workspace CLI (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        cli.py
                    </code>
                    ), and the guided workflow CLI (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        workflow_cli.py
                    </code>
                    )—delegate to{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        analyzers/workflow_orchestrator.py::execute_unified_workflow()
                    </code>
                    .
                </p>
            </DocSection>

            <DocSection title="Ten-Stage Execution Pipeline">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Stage</th>
                                <th className="px-4 py-3">Subsystem</th>
                                <th className="px-4 py-3">Module</th>
                                <th className="px-4 py-3">Function</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {pipelineStages.map((item) => (
                                <tr key={item.step} className="align-top">
                                    <td className="px-4 py-3 font-mono text-xs text-primary">
                                        {item.step}
                                    </td>
                                    <td className="px-4 py-3 font-medium text-foreground">
                                        {item.stage}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs text-muted">
                                        {item.component}
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {item.purpose}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Deterministic Hardening & Evidence Partitioning">
                <p>
                    Rather than rewriting prompts with an external generative
                    model,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        LocalPromptOptimizer
                    </code>{" "}
                    applies reproducible rules: secrets are substituted with{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        os.environ.get(...)
                    </code>
                    , confirmed vulnerabilities receive targeted security
                    controls, and outputs are partitioned into three evidence
                    tiers:{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        confirmed_vulnerability
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        potential_attack_surface
                    </code>
                    , and{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        not_identified_from_info
                    </code>
                    .
                </p>

                <DocCallout label="Next Reading">
                    Explore the module layout, API endpoints, and MCDM ranking
                    formulae in{" "}
                    <Link
                        href="/system-architecture"
                        className="font-medium text-primary underline underline-offset-4"
                    >
                        System Architecture
                    </Link>
                    .
                </DocCallout>
            </DocSection>
        </DocPage>
    )
}

