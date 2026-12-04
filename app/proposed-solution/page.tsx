import type { Metadata } from "next"

import { DocPage, DocSection } from "../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Proposed Solution — PromptShield AI",
    description:
        "Solution statement and structured design plan describing how PromptShield AI resolves prompt security, architectural risk, model selection, and prompt hardening challenges.",
}

const solutionPlan = [
    {
        step: "01",
        title: "Pre-Execution Secret Detection & Redaction",
        detail: "Scan raw developer prompts locally for exposed credentials, API keys, private keys, database connection strings, and hardcoded passwords, replacing sensitive tokens with environment-variable references before any downstream processing.",
    },
    {
        step: "02",
        title: "Prompt Injection & Malicious Intent Screening",
        detail: "Evaluate each prompt through a dedicated binary security classifier prior to execution to separate legitimate software engineering requests from instruction-override and jailbreak attempts.",
    },
    {
        step: "03",
        title: "Control-Aware Architectural Risk Assessment",
        detail: "Inspect natural-language requirements across 15 application vulnerability risk categories while extracting explicitly stated security controls and negations, distinguishing confirmed risks from potential attack surfaces.",
    },
    {
        step: "04",
        title: "Task & Scope-Driven Multi-Criteria Model Selection",
        detail: "Classify the engineering task and predict required implementation scope (frontend, backend, database, API, authentication, and external integrations) to compare and rank foundation models, IDE assistants, and AI app builders within isolated categories using transparent token, cost, and suitability criteria.",
    },
    {
        step: "05",
        title: "Deterministic Prompt Hardening & Re-Verification",
        detail: "Rewrite prompts using reproducible rule-based transformations—preserving declared safeguards, injecting targeted security controls, and validating target model token budgets—then re-analyze the hardened prompt to verify reduced risk and measurable deltas.",
    },
]

export default function ProposedSolutionPage() {
    return (
        <DocPage
            category="Introduction"
            title="Proposed Solution"
            summary="Solution statement and design plan explaining how PromptShield AI addresses pre-execution prompt security, architectural risk analysis, and structured model selection."
        >
            <DocSection title="Solution Statement">
                <p>
                    PromptShield AI addresses the risks of uninspected AI
                    prompting by introducing a structured, pre-execution
                    analysis and deterministic hardening pipeline that operates
                    before a prompt reaches any external model or development
                    workflow. Instead of relying on ad-hoc manual review or
                    sending sensitive prompts to third-party moderation
                    services, the platform evaluates security exposure,
                    architectural risk, engineering scope, and model suitability
                    in one coordinated local pass.
                </p>
            </DocSection>

            <DocSection title="Solution Design Plan">
                <p className="text-muted">
                    To resolve each challenge identified in the problem
                    statement systematically, the solution is constructed around
                    five sequential stages:
                </p>

                <ol className="divide-y divide-border border-y border-border">
                    {solutionPlan.map((item) => (
                        <li
                            key={item.step}
                            className="flex flex-col gap-1.5 py-4 sm:flex-row sm:gap-6"
                        >
                            <span className="shrink-0 font-mono text-xs font-medium text-primary sm:w-14 sm:pt-1">
                                Step {item.step}
                            </span>
                            <div>
                                <h3 className="text-sm font-semibold text-foreground">
                                    {item.title}
                                </h3>
                                <p className="mt-1 text-sm leading-relaxed text-muted">
                                    {item.detail}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </DocSection>
        </DocPage>
    )
}
