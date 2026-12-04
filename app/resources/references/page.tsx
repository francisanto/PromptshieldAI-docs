import type { Metadata } from "next"

import { DocPage, DocSection } from "../../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "References — PromptShield AI",
    description:
        "Academic citations, dataset provenance references, and security standards documented in PromptShield AI.",
}

export default function ReferencesPage() {
    return (
        <DocPage
            category="Resources"
            title="References"
            summary="Verified academic papers, dataset citations, and security standards referenced across PromptShield AI."
        >
            <DocSection title="Citations">
                <p className="text-muted">
                    Academic and technical citations are recorded in{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        docs/datasets/DATASETS_AND_LICENSING.md
                    </code>
                    .
                </p>
            </DocSection>
        </DocPage>
    )
}
