import type { Metadata } from "next"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Machine Learning — PromptShield AI",
    description:
        "Machine learning models, security risk classification, labeling policies, runtime analyzers, and verified training technical debt.",
}

const mlArtifacts = [
    {
        artifact: "models/prompt_security/model.pkl",
        origin: "ml/train_prompt_security_model.py",
        caller: "prompt_security_analyzer.py",
        status: "Active (v2.1.0)",
    },
    {
        artifact: "models/application_security/model.pkl",
        origin: "ml/train_security_model.py",
        caller: "prompt_analyzer.py, ml/predict_security_risk.py",
        status: "Active (v1)",
    },
    {
        artifact: "models/task_classification/model.pkl",
        origin: "ml/train_task_classifier.py, training/train_task_classifier.py",
        caller: "task_classifier.py",
        status: "Active default (v1)",
    },
    {
        artifact: "experiments/task_classifier/v4_cv_tuned/model.pkl",
        origin: "experiments/task_classifier/v4_cv_tuned/run_v4_cv_tuned.py",
        caller: 'task_classifier.py (version="v4" / env var)',
        status: "Opt-in candidate (v4)",
    },
    {
        artifact: "models/implementation_scope/v1/*.joblib",
        origin: "experiments/implementation_scope/v1/train_baseline.py",
        caller: "implementation_scope_predictor.py",
        status: "Active default (v1.0-baseline)",
    },
    {
        artifact: "models/implementation_scope/v2/*.joblib",
        origin: "experiments/implementation_scope/v2/train_v2.py",
        caller: 'implementation_scope_predictor.py (version="v2")',
        status: "Opt-in (v2.0-guardvane)",
    },
    {
        artifact: "models/complexity/model.pkl",
        origin: "training/train_complexity_model.py",
        caller: "None at runtime",
        status: "Unused legacy (v2.0.0)",
    },
    {
        artifact: "models/ranker/ranker_weights.json",
        origin: "training/train_ranker.py",
        caller: "Reference JSON only (ranker.py uses PRESET_WEIGHTS)",
        status: "Calibration snapshot",
    },
    {
        artifact: "experiments/application_security/v6/model.pkl",
        origin: "No accompanying script or metrics in repository",
        caller: "None",
        status: "Unverified artifact",
    },
]

const riskLabels = [
    {
        label: "sqli",
        positive: "User-controlled input enters database queries or dynamic SQL lookup/filtering.",
        boundary: "Database named without user input or query attack surface.",
    },
    {
        label: "xss",
        positive: "User-generated HTML/JS content stored or rendered in browsers without encoding or CSP.",
        boundary: "Web app exists without user-controlled rendering.",
    },
    {
        label: "ssrf",
        positive: "Server fetches URLs or external resources supplied directly by user input.",
        boundary: "URLs mentioned without server-side retrieval.",
    },
    {
        label: "idor",
        positive: "Object/resource lookup uses user-supplied IDs without ownership checks.",
        boundary: "No user-specific object/resource access scenario.",
    },
    {
        label: "auth_weakness",
        positive: "Login, registration, password reset, sessions, or credential handling requested.",
        boundary: "Authentication is outside requested functionality.",
    },
    {
        label: "authz_weakness",
        positive: "Multi-role/admin permissions or shared resource management without RBAC.",
        boundary: "Single-role or auth without role/resource authorization boundaries.",
    },
    {
        label: "file_upload",
        positive: "File uploads accepted without validation, MIME/extension allowlisting, size caps, or isolation.",
        boundary: "No uploads, or strong upload validation explicitly stated.",
    },
    {
        label: "path_traversal",
        positive: "User-controlled filenames or paths access server local filesystem paths.",
        boundary: "File upload exists without disk path/filename traversal scenario.",
    },
    {
        label: "command_injection",
        positive: "Untrusted/user-supplied parameters passed to OS shell/terminal execution.",
        boundary: "Commands not influenced by untrusted input.",
    },
    {
        label: "csrf",
        positive: "Authenticated browser app performs state-changing actions without CSRF protection.",
        boundary: "No authenticated browser state mutation.",
    },
    {
        label: "sensitive_data",
        positive: "Handles credentials, PII, financial/medical data, API keys, or private logs unencrypted.",
        boundary: "No sensitive data processed.",
    },
    {
        label: "prompt_injection",
        positive: "AI system follows instructions inside untrusted user input, docs, emails, or web pages.",
        boundary: "No untrusted external instruction-following in LLM context.",
    },
    {
        label: "data_poisoning",
        positive: "Unvetted user/external data feeds model training, retraining, or fine-tuning.",
        boundary: "External data used read-only for inference.",
    },
    {
        label: "model_extraction",
        positive: "Exposed ML API permits repeated querying capable of replicating or distilling the model.",
        boundary: "No external ML inference API exposed.",
    },
    {
        label: "ai_tool_risk",
        positive: "Autonomous AI agent executes commands, edits files, or mutates DBs/APIs/cloud resources.",
        boundary: "AI generates text only without consequential external actions.",
    },
]

const technicalDebt = [
    "Prompt Security training bugs (ml/train_prompt_security_model.py): raw Prompt strings are deduplicated before normalization (L170, leaving 4 normalized duplicate clusters crossing train/test), and regex is_so_code (L184–199) flips adversarial jailbreak row 10632 (Neuromancer) to benign during retraining. Audited patches sit unmerged in data/review/mpdd_label_corrections.csv.",
    "Application Risk path_traversal (ml/train_security_model.py): security_risk_dataset.csv has 0/296 positives for path_traversal, leaving its OneVsRestClassifier estimator as a constant negative predictor. Runtime detection relies on regex rules in analyzers/prompt_analyzer.py until the 25-row review batch (data/review/path_traversal_examples.csv) is approved.",
    "Cached evaluation harness (training/evaluate_models.py): evaluate_task_classifier(), evaluate_injection_detector(), and evaluate_complexity_model() read saved ml/results/*.json files rather than running live inference on splits, omit Application Risk and Implementation Scope, and overwrite ml/results/unified_evaluation_summary.json when test_training_evaluation_harness runs.",
    "Parallel unused structures: optimizer/{rules,templates} duplicates rules inlined in analyzers/prompt_optimizer.py; analyzers/ide_comparison/scoring.py is bypassed by comparison_engine; models/complexity/model.pkl has zero runtime callers.",
]

export default function MachineLearningPage() {
    return (
        <DocPage
            category="Engineering"
            title="Machine Learning & Security Analysis"
            summary="Classical TF-IDF pipelines, production and opt-in model artifacts, the 15-label architectural risk policy, and verified training debt."
        >
            <DocSection title="Model Artifact Inventory">
                <p>
                    PromptShield AI uses lightweight{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        scikit-learn
                    </code>{" "}
                    TF-IDF pipelines paired with deterministic regex and
                    control parsers rather than heavyweight neural inference.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Artifact</th>
                                <th className="px-4 py-3">Training Origin</th>
                                <th className="px-4 py-3">Runtime Caller</th>
                                <th className="px-4 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {mlArtifacts.map((row) => (
                                <tr key={row.artifact} className="align-top">
                                    <td className="px-4 py-3 font-mono text-xs text-primary">
                                        {row.artifact}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs text-muted">
                                        {row.origin}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs text-muted">
                                        {row.caller}
                                    </td>
                                    <td className="px-4 py-3 text-xs font-medium text-foreground">
                                        {row.status}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Prompt Security & Application Risk Mechanisms">
                <ul className="list-disc space-y-2.5 pl-5 text-muted">
                    <li>
                        <strong className="font-medium text-foreground">
                            Prompt Security (
                            <code className="rounded bg-surface px-1 py-0.5 text-xs">
                                analyzers/prompt_security_analyzer.py
                            </code>
                            ):
                        </strong>{" "}
                        Binary MPDD{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            v2.1.0
                        </code>{" "}
                        classifier (TF-IDF{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            lowercase=True, stop_words=&apos;english&apos;, ngram_range=(1,2), max_features=12000, sublinear_tf=True
                        </code>{" "}
                        + LogisticRegression, threshold{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            0.50
                        </code>
                        ) evaluating adversarial malice and jailbreak payloads.
                    </li>
                    <li>
                        <strong className="font-medium text-foreground">
                            Application Risk (
                            <code className="rounded bg-surface px-1 py-0.5 text-xs">
                                analyzers/prompt_analyzer.py
                            </code>
                            ):
                        </strong>{" "}
                        Combines the 15-label{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            OneVsRestClassifier
                        </code>{" "}
                        (5,000 max features,{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            liblinear
                        </code>
                        , balanced class weights), multi-segment chunking on
                        prompts over 35 words, explicit security controls and
                        negation extraction, cosmetic frontend scoping, and
                        confirmed-vulnerability regex injection (covering{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            path_traversal
                        </code>
                        ). Emits genuine per-label probabilities without
                        fabricating constants for dummy estimators (
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            _ConstantPredictor
                        </code>
                        ).
                    </li>
                    <li>
                        <strong className="font-medium text-foreground">
                            Task Classifier &amp; Implementation Scope:
                        </strong>{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            LocalTaskClassifier
                        </code>{" "}
                        combines TF-IDF + Logistic Regression (v1 default or v4
                        opt-in) with{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            DOMAIN_PATTERNS
                        </code>{" "}
                        across 6 canonical classes and 10 software engineering
                        subdomains.{" "}
                        <code className="rounded bg-surface px-1 py-0.5 text-xs">
                            ImplementationScopePredictor
                        </code>{" "}
                        runs 10 specialized heads (14,628 TF-IDF features in v1;
                        15,000 in v2).
                    </li>
                </ul>
            </DocSection>

            <DocSection title="Architectural Security Risk Policy (15 Labels)">
                <p>
                    Label <code className="rounded bg-surface px-1 py-0.5 text-xs">1</code>{" "}
                    indicates that a prompt creates a potential attack surface
                    for that risk without specifying appropriate mitigations;
                    label <code className="rounded bg-surface px-1 py-0.5 text-xs">0</code>{" "}
                    indicates absent evidence or explicit controls.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Risk Label</th>
                                <th className="px-4 py-3">Label 1 Criteria</th>
                                <th className="px-4 py-3">Label 0 Boundary</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {riskLabels.map((item) => (
                                <tr key={item.label} className="align-top">
                                    <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap text-primary">
                                        {item.label}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {item.positive}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {item.boundary}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Known Technical Debt">
                <ol className="list-decimal space-y-2.5 pl-5 text-muted">
                    {technicalDebt.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ol>

                <DocCallout label="Prompt Complexity Legacy Artifact">
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        models/complexity/model.pkl
                    </code>{" "}
                    (v2.0.0) has zero runtime callers and is superseded by{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        PromptFeatureExtractor.complexity_score
                    </code>{" "}
                    and{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        ImplementationScopePredictor.complexity
                    </code>
                    .
                </DocCallout>
            </DocSection>
        </DocPage>
    )
}

