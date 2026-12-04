import type { Metadata } from "next"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "System Architecture — PromptShield AI",
    description:
        "Backend repository structure, unified workflow pipeline, FastAPI and CLI interfaces, model comparison engine, and prompt optimization design.",
}

const repoDirectories = [
    {
        path: "main.py",
        role: "FastAPI backend (v1.2.0) exposing 7 local HTTP routes without CORS or static web UI routes.",
    },
    {
        path: "cli.py, run_cli.sh",
        role: "Interactive terminal workspace (menu options 0–8) and non-interactive flags (--prompt, --file, --workflow, --scope-version, --task-version).",
    },
    {
        path: "workflow_cli.py, run_workflow_cli.sh",
        role: "Guided 5-step workflow CLI delegating execution to analyzers/workflow_orchestrator.py.",
    },
    {
        path: "analyzers/",
        role: "Core security analyzers, workflow orchestrator, implementation scope predictor, comparison engine, and prompt optimizer.",
    },
    {
        path: "optimizer/",
        role: "Standalone modular decomposition of brevity, clarity, and security rules/templates (reference package).",
    },
    {
        path: "models/",
        role: "Production .pkl / .joblib artifacts, compatibility symlinks, ranker_weights.json, and Pydantic schemas (models/schemas.py).",
    },
    {
        path: "ml/ & training/",
        role: "Training scripts, inference utilities, benchmark evaluation harness (evaluate_models.py), and JSON metric outputs (ml/results/).",
    },
    {
        path: "data/ & experiments/",
        role: "Partitioned corpora (raw/, clean/, incoming/, splits/, review/, manifests/, external/) and isolated experiment artifacts.",
    },
    {
        path: "tests/ & documentation/",
        role: "8 automated pytest modules, 30-case golden benchmark suite (tests/data/), and Markdown documentation.",
    },
]

const apiRoutes = [
    {
        route: "GET /",
        schema: "JSON message",
        purpose:
            'Health check returning {"message": "PromptShield AI backend is running"}.',
    },
    {
        route: "POST /analyze",
        schema: "Dict[str, Any]",
        purpose:
            "Runs secret scan, prompt injection classifier, application risk analyzer, control/negation extraction, and task classifier (v1 or v4).",
    },
    {
        route: "GET /models",
        schema: "List[ModelMetadataSchema]",
        purpose:
            "Lists registered entries filtered by category, provider, include_deprecated, include_preview, and status.",
    },
    {
        route: "GET /models/{model_id}",
        schema: "ModelMetadataSchema",
        purpose:
            "Fetches metadata, capabilities, lifecycle dates, and pricing for any registered item (404 if missing).",
    },
    {
        route: "POST /compare-models",
        schema: "ModelComparisonResponse",
        purpose:
            "Executes WSM or TOPSIS ranking within a single category (foundation_model, ide_assistant, or app_builder).",
    },
    {
        route: "POST /workflow",
        schema: "WorkflowResponse",
        purpose:
            "Runs execute_unified_workflow() end-to-end with scope prediction, comparisons, optimization, and post-opt re-analysis.",
    },
    {
        route: "POST /optimize",
        schema: "OptimizeResponse",
        purpose:
            "Performs security analysis, scope prediction, deterministic hardening, post-opt re-analysis, and token/cost delta checks.",
    },
]

const registryCounts = [
    {
        category: "foundation_model",
        total: "55",
        active: "24",
        preview: "1 (gemini-3.1-pro-preview)",
        deprecated: "7",
        retired: "23",
    },
    {
        category: "ide_assistant",
        total: "4",
        active: "4",
        preview: "0",
        deprecated: "0",
        retired: "0",
    },
    {
        category: "app_builder",
        total: "4",
        active: "4",
        preview: "0",
        deprecated: "0",
        retired: "0",
    },
]

const tokenizerAdapters = [
    {
        pattern: "gpt*, o1*, o3*, o4*",
        adapter: "OpenAITokenizerAdapter (tiktoken o200k_base / cl100k_base)",
        method: "exact",
        confidence: "1.0",
    },
    {
        pattern: "gemini*",
        adapter: "GeminiTokenizerAdapter (3.60 code / 4.15 prose chars)",
        method: "approximate",
        confidence: "None",
    },
    {
        pattern: "claude*",
        adapter: "ClaudeTokenizerAdapter (3.50 code / 3.95 prose chars)",
        method: "approximate",
        confidence: "None",
    },
    {
        pattern: "grok*",
        adapter: "GrokTokenizerAdapter (3.55 code / 4.05 prose chars)",
        method: "approximate",
        confidence: "None",
    },
    {
        pattern: "deepseek*",
        adapter: "DeepSeekTokenizerAdapter (3.20 code / 3.33 prose, 0.60 CJK)",
        method: "approximate",
        confidence: "None",
    },
    {
        pattern: "Other IDs",
        adapter: "UnsupportedTokenizerAdapter (chars / 4.0)",
        method: "unsupported",
        confidence: "None",
    },
]

const presets = [
    {
        preset: "balanced",
        suitability: "0.45",
        cost: "0.35",
        context: "0.20",
        notes: "Default foundation model preset",
    },
    {
        preset: "cost_optimized",
        suitability: "0.20",
        cost: "0.70",
        context: "0.10",
        notes: "Applies 0.5x suitability gate if suitability < 0.50",
    },
    {
        preset: "quality_optimized",
        suitability: "0.80",
        cost: "0.05",
        context: "0.15",
        notes: "Prioritizes task fit and code aptitude",
    },
    {
        preset: "long_context",
        suitability: "0.25",
        cost: "0.25",
        context: "0.50",
        notes: "Prioritizes log10 context window",
    },
]

export default function SystemArchitecturePage() {
    return (
        <DocPage
            category="Engineering"
            title="System Architecture"
            summary="Backend service structure, unified orchestration pipeline, HTTP/CLI interfaces, multi-criteria ranking engine, and deterministic prompt optimization."
        >
            <DocSection title="Backend Repository Structure">
                <p>
                    The backend repository houses the FastAPI server, terminal
                    CLIs, ML training and inference pipelines, datasets, and
                    automated tests. No web frontend source resides in the
                    backend repository; external UIs communicate over HTTP.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Path</th>
                                <th className="px-4 py-3">Responsibility</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {repoDirectories.map((item) => (
                                <tr key={item.path} className="align-top">
                                    <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-primary">
                                        {item.path}
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {item.role}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="API & CLI Interfaces">
                <p>
                    The FastAPI backend (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        main.py
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        v1.2.0
                    </code>
                    ) serves 7 endpoints locally (Swagger UI at{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        http://localhost:8000/docs
                    </code>
                    ), while{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        cli.py
                    </code>{" "}
                    and{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        workflow_cli.py
                    </code>{" "}
                    expose interactive and scripted terminal access.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Endpoint</th>
                                <th className="px-4 py-3">Response Schema</th>
                                <th className="px-4 py-3">Behavior</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {apiRoutes.map((item) => (
                                <tr key={item.route} className="align-top">
                                    <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-primary">
                                        {item.route}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-foreground">
                                        {item.schema}
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {item.purpose}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <div className="space-y-2 pt-2">
                    <h3 className="font-sans text-sm font-semibold text-foreground">
                        Version Resolution Precedence
                    </h3>
                    <p className="text-muted">
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                            GUARDVANE_TASK_CLASSIFIER_VERSION
                        </code>{" "}
                        selects <code className="rounded bg-surface px-1.5 py-0.5 text-xs">v1</code>{" "}
                        (default) or{" "}
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs">v4</code>
                        . Explicit Python arguments, API payload parameters (
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                            task_version
                        </code>
                        ,{" "}
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                            scope_version
                        </code>
                        ), and CLI flags (
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                            --task-version
                        </code>
                        ,{" "}
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                            --scope-version
                        </code>
                        ) always override environment variables; invalid
                        versions return HTTP{" "}
                        <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                            400
                        </code>
                        .
                    </p>
                </div>
            </DocSection>

            <DocSection title="Model Comparison & MCDM Ranking Engine">
                <p>
                    Implemented in{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        analyzers/model_comparison/
                    </code>{" "}
                    and audited on 2026-12-02 with strict category isolation so{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        foundation_model
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        ide_assistant
                    </code>
                    , and{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        app_builder
                    </code>{" "}
                    pools are never mixed.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Category</th>
                                <th className="px-4 py-3">Total</th>
                                <th className="px-4 py-3">Active / GA</th>
                                <th className="px-4 py-3">Preview</th>
                                <th className="px-4 py-3">Deprecated</th>
                                <th className="px-4 py-3">Retired</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {registryCounts.map((row) => (
                                <tr key={row.category}>
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {row.category}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {row.total}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs font-medium">
                                        {row.active}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.preview}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.deprecated}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {row.retired}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <p className="text-muted">
                    Default active pools span 24 foundation models across 5
                    providers (OpenAI 6, Google 8, Anthropic 4, xAI 4, DeepSeek
                    2), 4 IDEs (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        cursor
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        windsurf
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        github-copilot
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        google-antigravity
                    </code>
                    ), and 4 app builders (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        v0-dev
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        bolt-new
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        lovable-dev
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        replit-agent
                    </code>
                    ).
                </p>

                <h3 className="pt-2 font-sans text-sm font-semibold text-foreground">
                    Offline Tokenizers &amp; Cost Estimation
                </h3>
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Provider Pattern</th>
                                <th className="px-4 py-3">Adapter</th>
                                <th className="px-4 py-3">Method</th>
                                <th className="px-4 py-3">Confidence</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {tokenizerAdapters.map((item) => (
                                <tr key={item.pattern}>
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {item.pattern}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {item.adapter}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {item.method}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-muted">
                                        {item.confidence}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <p className="text-muted">
                    Cost calculation (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        cost_calculator.py
                    </code>
                    ) outputs separate{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        input_cost_usd
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        cached_input_cost_usd
                    </code>
                    , and{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        output_cost_usd
                    </code>{" "}
                    with <code className="rounded bg-surface px-1.5 py-0.5 text-xs">is_estimate=True</code>
                    ; unknown pricing returns{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        None
                    </code>{" "}
                    and is never coerced to{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        $0.00
                    </code>
                    .
                </p>

                <h3 className="pt-2 font-sans text-sm font-semibold text-foreground">
                    Suitability &amp; MCDM Ranking Presets (WSM / TOPSIS)
                </h3>
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Preset</th>
                                <th className="px-4 py-3">Suitability</th>
                                <th className="px-4 py-3">Cost (log10 inv)</th>
                                <th className="px-4 py-3">Context (log10)</th>
                                <th className="px-4 py-3">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {presets.map((item) => (
                                <tr key={item.preset}>
                                    <td className="px-4 py-2.5 font-mono text-xs text-primary">
                                        {item.preset}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {item.suitability}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {item.cost}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {item.context}
                                    </td>
                                    <td className="px-4 py-2.5 text-muted">
                                        {item.notes}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <DocCallout label="Non-Fabrication Policy">
                    Every comparison response declares{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        score_type=&quot;heuristic_recommendation_score&quot;
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        score_basis=&quot;manual_heuristic_tier_assignment&quot;
                    </code>{" "}
                    (or rubric evaluation for IDEs/builders), and{" "}
                    <code className="rounded bg-surface px-1 py-0.5 text-xs">
                        benchmark_status=&quot;unavailable (offline platform does not fabricate third-party benchmark scores)&quot;
                    </code>
                    .
                </DocCallout>
            </DocSection>

            <DocSection title="Deterministic Prompt Optimization">
                <p>
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        LocalPromptOptimizer
                    </code>{" "}
                    (
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        analyzers/prompt_optimizer.py
                    </code>
                    ) rewrites prompts without external LLM APIs. It replaces
                    detected secrets with{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        os.environ.get(...)
                    </code>
                    , routes prompts across{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        educational
                    </code>
                    ,{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        adversarial
                    </code>
                    , or software engineering branches, injects security
                    requirements for flagged risks while respecting declared
                    controls, and validates token-window fit against an optional{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        selected_model_id
                    </code>
                    .
                </p>
            </DocSection>
        </DocPage>
    )
}

