import type { Metadata } from "next"

import { DocPage, DocSection } from "../../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Collection — PromptShield AI",
    description:
        "Project collection of technical reports, architecture documentation, dataset manifests, and experimental benchmarks.",
}

export default function CollectionPage() {
    return (
        <DocPage
            category="Resources"
            title="Collection"
            summary="Structured index of repository documentation, system architecture reports, dataset manifests, and evaluation records."
        >
            <DocSection title="Repository Artifacts">
                <p className="text-muted">
                    Project documentation sources reside in{" "}
                    <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                        docs/
                    </code>
                    .
                </p>
            </DocSection>
        </DocPage>
    )
}
