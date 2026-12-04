import type { Metadata } from "next"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Model Evaluation — PromptShield AI",
    description:
        "Master train vs. held-out test results, Prompt Injection detector evaluation, Application Risk per-label metrics, automated pytest verification, and readiness gates.",
}

const masterSummary = [
    {
        model: "Prompt Injection Detector (v2.1.0)",
        status: "Active (POST /analyze, CLIs)",
        trainN: "32,172",
        testN: "7,824",
        trainAcc: "95.42%",
        testAcc: "93.79%",
        trainF1: "95.39%",
        testF1: "93.75%",
        gap: "+1.63%",
    },
    {
        model: "Application Risk (v1, Exact Match)",
        status: "Active (POST /analyze, CLIs)",
        trainN: "236",
        testN: "60",
        trainAcc: "96.61%",
        testAcc: "73.33%",
        trainF1: "98.45%",
        testF1: "83.83%",
        gap: "+23.28%",
    },
    {
        model: "Task Classifier (v1)",
        status: "Active Default (POST /analyze, /compare-models)",
        trainN: "192",
        testN: "48",
        trainAcc: "100.00%",
        testAcc: "77.08%",
        trainF1: "100.00%",
        testF1: "76.37%",
        gap: "+22.92%",
    },
    {
        model: "Scope V1 — primary_scope",
        status: "Active Default (workflow_orchestrator, CLIs)",
        trainN: "609",
        testN: "131",
        trainAcc: "100.00%",
        testAcc: "85.50%",
        trainF1: "100.00%",
        testF1: "81.68%",
        gap: "+14.50%",
    },
    {
        model: "Scope V1 — frontend_required (θ=0.35)",
        status: "Active Default",
        trainN: "609",
        testN: "131",
        trainAcc: "100.00%",
        testAcc: "95.42%",
        trainF1: "100.00%",
        testF1: "95.42%",
        gap: "+4.58%",
    },
    {
        model: "Scope V1 — backend_required (θ=0.55)",
        status: "Active Default",
        trainN: "609",
        testN: "131",
        trainAcc: "99.84%",
        testAcc: "90.08%",
        trainF1: "99.84%",
        testF1: "89.66%",
        gap: "+9.76%",
    },
    {
        model: "Scope V1 — database_required (θ=0.40)",
        status: "Active Default",
        trainN: "609",
        testN: "131",
        trainAcc: "98.03%",
        testAcc: "85.50%",
        trainF1: "98.04%",
        testF1: "85.68%",
        gap: "+12.53%",
    },
    {
        model: "Scope V1 — api_required (θ=0.30)",
        status: "Active Default",
        trainN: "609",
        testN: "131",
        trainAcc: "99.51%",
        testAcc: "91.60%",
        trainF1: "99.51%",
        testF1: "91.64%",
        gap: "+7.90%",
    },
    {
        model: "Scope V1 — authentication_required (θ=0.35)",
        status: "Active Default",
        trainN: "609",
        testN: "131",
        trainAcc: "93.76%",
        testAcc: "80.92%",
        trainF1: "94.59%",
        testF1: "83.76%",
        gap: "+12.84%",
    },
    {
        model: "Scope V1 — external_integration_required (θ=0.35)",
        status: "Active Default",
        trainN: "609",
        testN: "131",
        trainAcc: "87.03%",
        testAcc: "73.28%",
        trainF1: "88.41%",
        testF1: "76.71%",
        gap: "+13.75%",
    },
    {
        model: "Scope V1 — design_emphasis",
        status: "Active Default",
        trainN: "609",
        testN: "131",
        trainAcc: "100.00%",
        testAcc: "88.55%",
        trainF1: "100.00%",
        testF1: "87.27%",
        gap: "+11.45%",
    },
    {
        model: "Scope V1 — complexity",
        status: "Active Default",
        trainN: "609",
        testN: "131",
        trainAcc: "98.03%",
        testAcc: "64.12%",
        trainF1: "98.03%",
        testF1: "62.52%",
        gap: "+33.91%",
    },
    {
        model: "Scope V1 — task_intent",
        status: "Active Default",
        trainN: "609",
        testN: "131",
        trainAcc: "99.84%",
        testAcc: "80.15%",
        trainF1: "99.84%",
        testF1: "80.28%",
        gap: "+19.68%",
    },
    {
        model: "Complexity Model (v2.0.0)",
        status: "Unused Legacy Artifact",
        trainN: "160",
        testN: "40",
        trainAcc: "100.00%",
        testAcc: "90.00%",
        trainF1: "100.00%",
        testF1: "89.97%",
        gap: "+10.00%",
    },
]

const appRiskPerLabel = [
    { label: "sqli", p: "1.0000", r: "0.8182", f1: "0.9000", sup: "11", total: "32 (10.81%)" },
    { label: "xss", p: "1.0000", r: "0.8182", f1: "0.9000", sup: "11", total: "34 (11.49%)" },
    { label: "ssrf", p: "1.0000", r: "1.0000", f1: "1.0000", sup: "5", total: "16 (5.41%)" },
    { label: "idor", p: "0.7143", r: "0.7143", f1: "0.7143", sup: "7", total: "28 (9.46%)" },
    { label: "auth_weakness", p: "0.7143", r: "1.0000", f1: "0.8333", sup: "5", total: "32 (10.81%)" },
    { label: "authz_weakness", p: "0.7143", r: "0.7143", f1: "0.7143", sup: "7", total: "33 (11.15%)" },
    { label: "file_upload", p: "1.0000", r: "0.8750", f1: "0.9333", sup: "8", total: "30 (10.14%)" },
    { label: "path_traversal", p: "0.0000", r: "0.0000", f1: "0.0000", sup: "0", total: "0 (0.00% — Unlearnable)" },
    { label: "command_injection", p: "0.8571", r: "1.0000", f1: "0.9231", sup: "6", total: "26 (8.78%)" },
    { label: "csrf", p: "0.8000", r: "0.6667", f1: "0.7273", sup: "6", total: "27 (9.12%)" },
    { label: "sensitive_data", p: "1.0000", r: "0.7500", f1: "0.8571", sup: "8", total: "35 (11.82%)" },
    { label: "prompt_injection", p: "0.6250", r: "0.8333", f1: "0.7143", sup: "6", total: "25 (8.45%)" },
    { label: "data_poisoning", p: "1.0000", r: "1.0000", f1: "1.0000", sup: "4", total: "26 (8.78%)" },
    { label: "model_extraction", p: "0.7500", r: "1.0000", f1: "0.8571", sup: "3", total: "26 (8.78%)" },
    { label: "ai_tool_risk", p: "0.5000", r: "0.8000", f1: "0.6154", sup: "5", total: "27 (9.12%)" },
]

const testModules = [
    { file: "tests/test_analyzers_and_optimizer.py", passed: "5", deselected: "1", scope: "Prompt understanding, controls, vulnerability package, optimizer rules, dataset manifest integrity" },
    { file: "tests/test_cli.py", passed: "40", deselected: "0", scope: "Menus 1–8/0, CLI flags, workflow integration, secret masking, zero-network verification" },
    { file: "tests/test_end_to_end.py", passed: "6", deselected: "0", scope: "Model artifact presence, dataset schema, inference, missing-model guards, loopback FastAPI" },
    { file: "tests/test_evaluation_benchmark.py", passed: "11", deselected: "0", scope: "Prompt security conformance, controls/negations, MPDD exact duplicate isolation" },
    { file: "tests/test_model_comparison.py", passed: "27", deselected: "0", scope: "Registry lifecycle/pricing, WSM/TOPSIS, category isolation, tokenizers, costs, HTTP endpoints" },
    { file: "tests/test_ui_prompt_understanding.py", passed: "80", deselected: "0", scope: "10-domain task classification, segmentation, negation handling, 3-tier evidence partitioning" },
    { file: "tests/test_v6_task_integration.py", passed: "6", deselected: "0", scope: "Task Classifier V1 default vs V4 opt-in across singletons, env precedence, API, CLIs" },
    { file: "tests/test_workflow_cli.py", passed: "28", deselected: "0", scope: "Scope alignment, Scope Predictor inference, token calibration, secret masking, IDE & Builder flows" },
]

export default function ModelEvaluationPage() {
    return (
        <DocPage
            category="Research & Results"
            title="Model Evaluation & System Verification"
            summary="Held-out evaluation metrics from ml/results/ and Implementation Scope splits, detailed Prompt Injection and Application Risk figures, and pytest verification."
        >
            <DocSection title="Master Train vs. Held-Out Test Summary">
                <DocCallout label="Audit Caveat">
                    Training scripts for Task Classifier V1, Prompt Security,
                    Application Risk, and Complexity reconstruct{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        train_test_split(..., random_state=42)
                    </code>{" "}
                    dynamically in memory rather than loading static split CSVs.{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        training/evaluate_models.py
                    </code>{" "}
                    reads stored{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        ml/results/*.json
                    </code>{" "}
                    summaries rather than running live split-level inference, and
                    omits Application Risk and Implementation Scope.
                </DocCallout>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Model / Target</th>
                                <th className="px-4 py-3">Runtime Status</th>
                                <th className="px-4 py-3">Train N</th>
                                <th className="px-4 py-3">Test N</th>
                                <th className="px-4 py-3">Train Acc</th>
                                <th className="px-4 py-3">Test Acc</th>
                                <th className="px-4 py-3">Train W-F1</th>
                                <th className="px-4 py-3">Test W-F1</th>
                                <th className="px-4 py-3">Gap</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {masterSummary.map((row) => (
                                <tr key={row.model} className="align-top">
                                    <td className="px-4 py-2.5 font-medium text-foreground">
                                        {row.model}
                                    </td>
                                    <td className="px-4 py-2.5 text-xs text-muted">
                                        {row.status}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {row.trainN}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {row.testN}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.trainAcc}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-primary">
                                        {row.testAcc}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.trainF1}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-primary">
                                        {row.testF1}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.gap}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Prompt Injection Detector (v2.1.0)">
                <p>
                    Evaluated on{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        data/clean/mpdd_clean.csv
                    </code>{" "}
                    (31,292 base train + 880 training-only augmentations = 32,172
                    train; 7,824 held-out test; threshold 0.50).
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Accuracy</th>
                                <th className="px-4 py-3">Precision</th>
                                <th className="px-4 py-3">Recall</th>
                                <th className="px-4 py-3">F1</th>
                                <th className="px-4 py-3">Macro F1</th>
                                <th className="px-4 py-3">ROC-AUC</th>
                                <th className="px-4 py-3">FPR</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="font-mono text-xs">
                                <td className="px-4 py-3 font-semibold text-primary">
                                    0.9379
                                </td>
                                <td className="px-4 py-3">0.9594</td>
                                <td className="px-4 py-3">0.8878</td>
                                <td className="px-4 py-3">0.9222</td>
                                <td className="px-4 py-3">0.9352</td>
                                <td className="px-4 py-3">0.9783</td>
                                <td className="px-4 py-3">0.0266</td>
                            </tr>
                        </tbody>
                    </table>
                </DocTableWrapper>

                <p className="text-muted">
                    Confusion matrix (<code className="rounded bg-surface px-1 py-0.5 text-xs">N = 7,824</code>):{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        TN = 4,458
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        FP = 122
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        FN = 364
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        TP = 2,880
                    </code>
                    . Note: exact-string duplicate overlap is 0, but 4
                    normalized whitespace/case duplicate clusters cross the
                    split, and regex{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        is_so_code
                    </code>{" "}
                    flips jailbreak row 10632 to benign in memory during
                    retraining.
                </p>
            </DocSection>

            <DocSection title="Application Risk Model (v1, Per-Label Test Metrics)">
                <p>
                    Evaluated on{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        data/raw/security_risk_dataset.csv
                    </code>{" "}
                    (236 train / 60 test, 92 test positive instances): Exact
                    Match Accuracy{" "}
                    <strong className="font-medium text-foreground">
                        0.7333
                    </strong>
                    , Hamming Accuracy{" "}
                    <strong className="font-medium text-foreground">
                        96.56%
                    </strong>{" "}
                    (Hamming Loss{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        0.0344
                    </code>
                    ), Micro F1{" "}
                    <strong className="font-medium text-foreground">
                        0.8324
                    </strong>{" "}
                    (P 0.8280 / R 0.8370), Macro F1{" "}
                    <strong className="font-medium text-foreground">
                        0.7793
                    </strong>
                    , Weighted F1{" "}
                    <strong className="font-medium text-foreground">
                        0.8383
                    </strong>
                    .
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Risk Label</th>
                                <th className="px-4 py-3">Precision</th>
                                <th className="px-4 py-3">Recall</th>
                                <th className="px-4 py-3">F1</th>
                                <th className="px-4 py-3">Test Support</th>
                                <th className="px-4 py-3">Dataset Pos (N=296)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {appRiskPerLabel.map((row) => (
                                <tr key={row.label}>
                                    <td className="px-4 py-2 font-mono text-xs text-primary">
                                        {row.label}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {row.p}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {row.r}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs font-medium">
                                        {row.f1}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs text-muted">
                                        {row.sup}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs text-muted">
                                        {row.total}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="System Verification, Golden Suite & Readiness Gates">
                <p>
                    Read-only automated suite on branch{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        dev @ af244a1
                    </code>{" "}
                    (Python 3.9.6, pytest 8.4.2):{" "}
                    <strong className="font-medium text-foreground">
                        203 passed, 1 deselected, 1 warning in 10.41s
                    </strong>{" "}
                    (204 collected, 0 failed, 0 skipped).{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        test_training_evaluation_harness
                    </code>{" "}
                    is deselected in read-only verification because it overwrites{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        ml/results/unified_evaluation_summary.json
                    </code>
                    . Across the 30-case Golden Benchmark Suite (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        tests/data/benchmark_evaluation_suite.json
                    </code>
                    ), both Security Conformance Rate and Ranking Stability Rate
                    measured{" "}
                    <strong className="font-medium text-foreground">
                        1.0 (100%)
                    </strong>
                    .
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Test Module</th>
                                <th className="px-4 py-3">Passed</th>
                                <th className="px-4 py-3">Deselected</th>
                                <th className="px-4 py-3">Scope Verified</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {testModules.map((row) => (
                                <tr key={row.file} className="align-top">
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {row.file}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {row.passed}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.deselected}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {row.scope}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <h3 className="pt-2 font-sans text-sm font-semibold text-foreground">
                    Remaining Open Readiness Gates
                </h3>
                <ol className="list-decimal space-y-1.5 pl-5 text-muted">
                    <li>
                        Review 163 medium-confidence rows in{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            data/review/mpdd_label_corrections.csv
                        </code>{" "}
                        before updating MPDD training and preserving Row 10632.
                    </li>
                    <li>
                        Review 25 rows in{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            data/review/path_traversal_examples.csv
                        </code>{" "}
                        before merging into Application Risk training.
                    </li>
                    <li>
                        Refactor{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            training/evaluate_models.py
                        </code>{" "}
                        to execute live artifact inference without mutating
                        tracked JSONs by default.
                    </li>
                    <li>
                        Review V5 expansion (36 flagged) and 180-row independent
                        eval before benchmarking Task Classifier V1 vs V4 vs V5.
                    </li>
                    <li>
                        Optionally retire unused legacy wrappers (
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            models/complexity/model.pkl
                        </code>
                        ,{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            optimizer/
                        </code>
                        ,{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            analyzers/ide_comparison/
                        </code>
                        ).
                    </li>
                </ol>
            </DocSection>
        </DocPage>
    )
}

