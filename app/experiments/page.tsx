import type { Metadata } from "next"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Experiments — PromptShield AI",
    description:
        "Task Classifier v1–v4 cross-validation and speed profiling benchmarks, plus Implementation Scope v1 vs v2 test comparisons.",
}

const taskProgression = [
    {
        version: "v1 (Production Default)",
        config: "192 orig train, liblinear C=1.5, max_features=6000",
        optIn: "Default",
        acc: "77.08%",
        macroP: "0.7887",
        f1: "0.7637",
        delta: "—",
    },
    {
        version: "v2_staged",
        config: "771 staged train, matched liblinear C=1.5",
        optIn: "No",
        acc: "79.17%",
        macroP: "0.7832",
        f1: "0.7671",
        delta: "+2.09% (+1 net)",
    },
    {
        version: "v3_speed_opt",
        config: "float32 TF-IDF + pickle.HIGHEST_PROTOCOL",
        optIn: "No",
        acc: "79.17%",
        macroP: "0.7832",
        f1: "0.7671",
        delta: "+2.09% (+1 net)",
    },
    {
        version: "v4_cv_tuned",
        config: "771 staged, lbfgs C=3.0, orig_domain_sample_weight=3.0, float32",
        optIn: 'Yes (task_version="v4")',
        acc: "83.33%",
        macroP: "0.8471",
        f1: "0.8285",
        delta: "+6.25% (+3 net)",
    },
    {
        version: "v5_dataset_expansion",
        config: "Script prepared; 215 expansion + 180 eval await review",
        optIn: "PENDING_HUMAN_REVIEW",
        acc: "N/A",
        macroP: "—",
        f1: "—",
        delta: "—",
    },
]

const cvProtocols = [
    {
        protocol: "Protocol A: Original 192 train (5-fold)",
        v1v2: "79.18% ± 9.45% (Macro F1: 0.7959)",
        v4Acc: "—",
        v4F1: "—",
    },
    {
        protocol: "Protocol B: Staged 771 train (5-fold)",
        v1v2: "90.80% ± 1.88% (Macro F1: 0.9071)",
        v4Acc: "91.18% ± 1.74%",
        v4F1: "0.9116 ± 0.0178",
    },
    {
        protocol: "Protocol C: Original 192 val folds, trained on fold + 579 synth",
        v1v2: "76.06% ± 5.88%",
        v4Acc: "81.27% ± 4.59%",
        v4F1: "0.8105 ± 0.0439",
    },
]

const speedProfile = [
    { metric: "Median Pipeline Fit", v2: "17.23 ms", v3: "17.28 ms", v4: "65.09 ms (lbfgs)" },
    { metric: "Median Serialization", v2: "38.75 ms (joblib)", v3: "4.11 ms (HIGHEST_PROTOCOL)", v4: "4.51 ms" },
    { metric: "Median Total End-to-End Build", v2: "56.92 ms", v3: "22.19 ms", v4: "71.74 ms" },
    { metric: "Median Artifact Load (joblib)", v2: "16.70 ms", v3: "17.04 ms", v4: "23.83 ms" },
    { metric: "Median Single Prompt Inference", v2: "0.3425 ms", v3: "0.3300 ms", v4: "0.4267 ms" },
    { metric: "Artifact Size", v2: "538,178 B", v3: "514,065 B", v4: "514,128 B" },
]

const scopeComparison = [
    { target: "primary_scope (6 cls)", v1Acc: "85.50%", v1F1: "0.3283 (W: 0.8168)", v2Acc: "83.97%", v2F1: "0.3149 (W: 0.8101)", winner: "V1" },
    { target: "frontend_required", v1Acc: "95.42%", v1F1: "0.9167", v2Acc: "90.84%", v2F1: "0.8378", winner: "V1" },
    { target: "backend_required", v1Acc: "90.08%", v1F1: "0.9360", v2Acc: "90.08%", v2F1: "0.9340", winner: "V1" },
    { target: "database_required", v1Acc: "85.50%", v1F1: "0.8119", v2Acc: "89.31%", v2F1: "0.8571", winner: "V2" },
    { target: "api_required", v1Acc: "91.60%", v1F1: "0.8451", v2Acc: "93.13%", v2F1: "0.8657", winner: "V2" },
    { target: "authentication_required", v1Acc: "80.92%", v1F1: "0.3902", v2Acc: "74.81%", v2F1: "0.2667", winner: "V1" },
    { target: "external_integration_required", v1Acc: "73.28%", v1F1: "0.5070", v2Acc: "79.39%", v2F1: "0.5574", winner: "V2" },
    { target: "design_emphasis (3 cls)", v1Acc: "88.55%", v1F1: "0.6987 (W: 0.8727)", v2Acc: "87.02%", v2F1: "0.6581 (W: 0.8551)", winner: "V1" },
    { target: "complexity (3 cls)", v1Acc: "64.12%", v1F1: "0.5338 (W: 0.6252)", v2Acc: "64.89%", v2F1: "0.5679 (W: 0.6404)", winner: "V2" },
    { target: "task_intent (6 cls)", v1Acc: "80.15%", v1F1: "0.6436 (W: 0.8028)", v2Acc: "79.39%", v2F1: "0.6294 (W: 0.7927)", winner: "V1" },
]

export default function ExperimentsPage() {
    return (
        <DocPage
            category="Research & Results"
            title="Experimental Benchmarks"
            summary="Controlled experiments for Task Classifier (v1–v4) and Implementation Scope Predictor (v1 vs v2) compiled from JSON evaluation artifacts."
        >
            <DocSection title="Task Classifier Progression (N = 48 Frozen Test Set)">
                <p>
                    Candidates{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        v2–v4
                    </code>{" "}
                    train on{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        data/clean/staged/task_classifier_staged_train.csv
                    </code>{" "}
                    (771 rows = 192 original + 579 accepted synthetic) while
                    preserving strict isolation from the frozen 48-row{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        TASK_DATASET
                    </code>{" "}
                    test set (8 items per class).
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Version</th>
                                <th className="px-4 py-3">Configuration</th>
                                <th className="px-4 py-3">Opt-In</th>
                                <th className="px-4 py-3">Test Acc</th>
                                <th className="px-4 py-3">Macro P</th>
                                <th className="px-4 py-3">Macro/W F1</th>
                                <th className="px-4 py-3">Δ vs V1</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {taskProgression.map((row) => (
                                <tr key={row.version} className="align-top">
                                    <td className="px-4 py-2.5 font-medium text-foreground">
                                        {row.version}
                                    </td>
                                    <td className="px-4 py-2.5 text-xs text-muted">
                                        {row.config}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.optIn}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-primary">
                                        {row.acc}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {row.macroP}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {row.f1}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.delta}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <p className="text-muted">
                    Statistical uncertainty on{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        N = 48
                    </code>
                    : Wilson 95% CI spans [63.46%, 86.69%] for{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        v1
                    </code>{" "}
                    (77.08%) vs. [65.74%, 88.27%] for{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        v2
                    </code>{" "}
                    (79.17%); exact McNemar discordant pairs yielded 4 fixed vs.
                    3 regressed (exact p = 1.0). Because each class contains
                    only 8 test rows (±1 item = ±12.5%), 5-fold CV is more
                    informative than small test deltas alone.
                </p>
            </DocSection>

            <DocSection title="5-Fold Stratified Cross-Validation & Speed Profiling">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Protocol</th>
                                <th className="px-4 py-3">v1 / v2 Match CV Acc</th>
                                <th className="px-4 py-3">v4_cv_tuned CV Acc</th>
                                <th className="px-4 py-3">v4 Macro F1</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {cvProtocols.map((row) => (
                                <tr key={row.protocol} className="align-top">
                                    <td className="px-4 py-2.5 font-medium text-foreground">
                                        {row.protocol}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.v1v2}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-primary">
                                        {row.v4Acc}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {row.v4F1}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <p className="text-muted">
                    Applying{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        orig_domain_sample_weight=3.0
                    </code>{" "}
                    with{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        lbfgs C=3.0
                    </code>{" "}
                    in{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        v4_cv_tuned
                    </code>{" "}
                    recovered 5.21 percentage points on Protocol C
                    original-distribution validation folds.
                </p>

                <h3 className="pt-2 font-sans text-sm font-semibold text-foreground">
                    Speed Profiling (25 Runs on 771 Rows)
                </h3>
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Metric</th>
                                <th className="px-4 py-3">v2_staged</th>
                                <th className="px-4 py-3">v3_speed_opt</th>
                                <th className="px-4 py-3">v4_cv_tuned</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {speedProfile.map((row) => (
                                <tr key={row.metric}>
                                    <td className="px-4 py-2 font-medium text-foreground">
                                        {row.metric}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs text-muted">
                                        {row.v2}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {row.v3}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs text-primary">
                                        {row.v4}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Implementation Scope: v1 Baseline vs. v2 Candidate">
                <p>
                    Both versions are evaluated on identical frozen partitions:{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        val.csv
                    </code>{" "}
                    (129 rows) and{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        test.csv
                    </code>{" "}
                    (131 rows).{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        v1
                    </code>{" "}
                    trains on 609 clean rows (14,628 features), whereas{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        v2
                    </code>{" "}
                    trains on Corpus A (659 rows) and Corpus B (1,659 rows,
                    15,000 features).
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Target Dimension</th>
                                <th className="px-4 py-3">V1 Test Acc</th>
                                <th className="px-4 py-3">V1 F1 / M-F1</th>
                                <th className="px-4 py-3">V2 Test Acc</th>
                                <th className="px-4 py-3">V2 F1 / M-F1</th>
                                <th className="px-4 py-3">Better F1</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {scopeComparison.map((row) => (
                                <tr key={row.target}>
                                    <td className="px-4 py-2 font-mono text-xs text-primary">
                                        {row.target}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {row.v1Acc}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {row.v1F1}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {row.v2Acc}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {row.v2F1}
                                    </td>
                                    <td className="px-4 py-2 font-mono text-xs font-semibold text-foreground">
                                        {row.winner}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <p className="text-muted">
                    <strong className="font-medium text-foreground">
                        Why v1 remains production default:
                    </strong>{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        v1
                    </code>{" "}
                    outperforms{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        v2
                    </code>{" "}
                    on 6 of 10 test targets, including{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        frontend_required
                    </code>{" "}
                    (+7.89 F1) and{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        authentication_required
                    </code>{" "}
                    (+12.35 F1, where v2&apos;s 1,000 templated expansion rows
                    increased false positives from 20 to 26 on unseen styles).
                </p>

                <DocCallout label="Unverified Experimental Artifact">
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        experiments/application_security/v6/model.pkl
                    </code>{" "}
                    (821,423 B) exists locally without an accompanying training
                    script, manifest, or JSON metrics file; no verified
                    evaluation metrics are available.
                </DocCallout>
            </DocSection>
        </DocPage>
    )
}

