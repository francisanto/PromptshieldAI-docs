import type { Metadata } from "next"

import { DocPage } from "../../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "References — PromptShield AI",
    description: "PromptShield AI references.",
}

export default function ReferencesPage() {
    return <DocPage category="Resources" title="References" />
}
