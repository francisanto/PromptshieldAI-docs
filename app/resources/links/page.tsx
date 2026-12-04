import type { Metadata } from "next"

import { DocPage, DocSection } from "../../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Links — PromptShield AI",
    description:
        "Verified repositories, published dataset links, and external resources for PromptShield AI.",
}

export default function LinksPage() {
    return (
        <DocPage
            category="Resources"
            title="Links"
            summary="Verified external repositories, dataset pages, and project resources."
        >
            <DocSection title="External Repositories">
                <p className="text-muted">
                    Verified project links from the repository configuration and
                    dataset citations.
                </p>
            </DocSection>
        </DocPage>
    )
}
