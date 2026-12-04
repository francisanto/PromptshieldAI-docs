import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"

import {
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Links — PromptShield AI",
    description:
        "Verified external project repositories and published dataset link for PromptShield AI.",
}

const verifiedRepositories = [
    {
        name: "Main Backend Repository (Backend-PromptShield)",
        url: "https://github.com/francisanto/Backend-PromptShield",
        source: "Repository configuration",
        description:
            "Core Python backend service (FastAPI v1.2.0), CLIs, ML pipelines, datasets, and automated pytest suite.",
    },
    {
        name: "Documentation Repository (PromptshieldAI-docs)",
        url: "https://github.com/francisanto/PromptshieldAI-docs",
        source: "package.json, mkdocs.yml",
        description:
            "Official platform documentation repository housing Markdown specifications and this Next.js frontend.",
    },
    {
        name: "Documentation Issue Tracker",
        url: "https://github.com/francisanto/PromptshieldAI-docs/issues",
        source: "package.json",
        description:
            "Issue tracker for the PromptShield AI documentation repository.",
    },
]

const datasetLinks = [
    {
        name: "PromptShield AI Security Dataset",
        url: "https://www.kaggle.com/datasets/francisanto/promptshield-ai-security-dataset",
        source: "Kaggle Dataset",
        description:
            "Published PromptShield AI security dataset on Kaggle.",
    },
]

export default function LinksPage() {
    return (
        <DocPage
            category="Resources"
            title="Links"
            summary="Verified project repositories and published dataset resources."
        >
            <DocSection title="Project Repositories">
                <p>
                    Repository access is centralized here rather than in the top
                    navigation header.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Resource</th>
                                <th className="px-4 py-3">Description</th>
                                <th className="px-4 py-3">Source</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {verifiedRepositories.map((item) => (
                                <tr key={item.url} className="align-top">
                                    <td className="px-4 py-3">
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                                        >
                                            <span>{item.name}</span>
                                            <ArrowUpRight
                                                size={14}
                                                aria-hidden="true"
                                            />
                                        </a>
                                        <p className="mt-1 font-mono text-xs text-muted break-all">
                                            {item.url}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {item.description}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs text-muted">
                                        {item.source}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>

            <DocSection title="Published Datasets">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Dataset</th>
                                <th className="px-4 py-3">Description</th>
                                <th className="px-4 py-3">Source</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {datasetLinks.map((item) => (
                                <tr key={item.url} className="align-top">
                                    <td className="px-4 py-3">
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                                        >
                                            <span>{item.name}</span>
                                            <ArrowUpRight
                                                size={14}
                                                aria-hidden="true"
                                            />
                                        </a>
                                        <p className="mt-1 font-mono text-xs text-muted break-all">
                                            {item.url}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {item.description}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs text-muted">
                                        {item.source}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>
            </DocSection>
        </DocPage>
    )
}
