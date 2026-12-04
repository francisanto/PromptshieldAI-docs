import type { Metadata } from "next"
import Link from "next/link"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Problem Statement — PromptShield AI",
    description:
        "Engineering and security challenges motivating local prompt analysis, risk detection, scope prediction, and deterministic hardening.",
}

const riskChallenges = [
    {
        domain: "Credential & Secret Exposure",
        problem:
            "Prompts frequently embed API keys, database connection URIs, private keys, or hardcoded passwords before submission.",
        mechanism:
            "9 compiled regex patterns in analyzers/sensitive_data_detector.py with local masking via redact_secret() and mask_sensitive_text().",
    },
    {
        domain: "Adversarial Prompt Injection",
        problem:
            "Untrusted inputs or embedded payloads attempt to override system instructions and bypass guardrails.",
        mechanism:
            "Offline binary classification (MPDD v2.1.0 TF-IDF + LogisticRegression) running independently of external LLM APIs.",
    },
    {
        domain: "Latent Architectural Risk",
        problem:
            "Natural-language application specifications often omit security controls and imply vulnerabilities such as SQLi, XSS, SSRF, IDOR, or path traversal.",
        mechanism:
            "15-label OneVsRest classifier combined with multi-segment chunking (>35 words), control/negation extraction, and deterministic regex injection.",
    },
    {
        domain: "Unstructured Tool & Model Selection",
        problem:
            "Choosing foundation models, IDE assistants, or app builders without predicted scope, token counts, or cost estimates leads to mismatched tools.",
        mechanism:
            "Task classification, 10-head Implementation Scope prediction, per-provider tokenizers, and WSM/TOPSIS multi-criteria ranking.",
    },
]

export default function ProblemStatementPage() {
    return (
        <DocPage
            category="Introduction"
            title="Problem Statement"
            summary="Why pre-execution prompt security, architectural vulnerability analysis, and model comparison require a deterministic, 100% local engineering pipeline."
        >
            <DocSection title="Core Engineering Challenges">
                <p>
                    Modern software workflows rely heavily on natural-language
                    prompts to generate application code, configure backends,
                    and orchestrate AI agents. Submitting raw prompts directly
                    to external LLM providers without pre-execution inspection
                    introduces compounding security, privacy, and engineering
                    risks.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Challenge Area</th>
                                <th className="px-4 py-3">Observed Gap</th>
                                <th className="px-4 py-3">Platform Response</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {riskChallenges.map((row) => (
                                <tr key={row.domain} className="align-top">
                                    <td className="px-4 py-3 font-medium text-foreground">
                                        {row.domain}
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {row.problem}
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {row.mechanism}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Requirement for Offline Execution">
                <p>
                    Relying on cloud-hosted moderation or analysis APIs defeats
                    confidentiality when inspecting prompts that may contain
                    credentials or proprietary requirements. Guardvane /
                    PromptShield AI addresses this constraint by executing all
                    security classification, tokenization heuristics, cost
                    estimation, ranking, and prompt hardening{" "}
                    <strong className="font-medium text-foreground">
                        100% locally
                    </strong>{" "}
                    with zero outbound network calls to external LLM provider
                    APIs.
                </p>

                <DocCallout label="Scope & Interpretation Boundary">
                    Application risk labels denote potential architectural
                    attack surfaces implied by natural-language requirements
                    rather than verified runtime SAST or penetration-testing
                    findings. See{" "}
                    <Link
                        href="/model-evaluation"
                        className="font-medium text-primary underline underline-offset-4"
                    >
                        Model Evaluation
                    </Link>{" "}
                    and{" "}
                    <Link
                        href="/datasets"
                        className="font-medium text-primary underline underline-offset-4"
                    >
                        Datasets
                    </Link>{" "}
                    for verified dataset limits and open readiness gates.
                </DocCallout>
            </DocSection>
        </DocPage>
    )
}

