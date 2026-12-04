import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"

import {
    DocCallout,
    DocPage,
    DocSection,
    DocTableWrapper,
} from "../../../components/docs/doc-page"

export const metadata: Metadata = {
    title: "Links — PromptShield AI",
    description:
        "Verified external project repositories, published dataset links, local development endpoints, and missing link disclosures.",
}

const verifiedRepositories = [
    {
        name: "Main Backend Repository (Backend-PromptShield)",
        url: "https://github.com/francisanto/Backend-PromptShield",
        source: "components/layout/navbar.tsx (prior header link)",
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
        description: "Issue tracker for the PromptShield AI documentation repository.",
    },
]

const datasetLinks = [
    {
        name: "PromptShield AI Security Benchmark",
        url: "https://www.kaggle.com/datasets/promptshield/promptshield-security-benchmark",
        source: "docs/datasets/DATASETS_AND_LICENSING.md",
        description:
            "Curated multi-label architectural security risk corpus and MPDD label repair annotations (CC BY 4.0).",
    },
    {
        name: "Malicious Prompt Detection Dataset (MPDD)",
        url: "https://www.kaggle.com/datasets/mohammedaminejebbar/malicious-prompt-detection-dataset-mpdd",
        source: "docs/datasets/DATASETS_AND_LICENSING.md",
        description:
            "Upstream binary malicious prompt corpus curated by Mohammed Amine Jebbar on Kaggle.",
    },
]

const missingOrLocalLinks = [
    {
        item: "Local FastAPI Swagger UI",
        status: "Local runtime only (http://localhost:8000/docs)",
        note: "Available when running .venv/bin/uvicorn main:app --reload --port 8000 in the backend workspace.",
    },
    {
        item: "Public Deployment / Live Demo URL",
        status: "Not configured in repository",
        note: "No hosted production URL or public demonstration link is defined in package.json, mkdocs.yml, or docs/.",
    },
    {
        item: "Direct URL for Hassan et al. (2025)",
        status: "Identifier only (arXiv:2602.08062)",
        note: "Cited as arXiv preprint arXiv:2602.08062 in DATASETS_AND_LICENSING.md without a stored hyperlink.",
    },
]

export default function LinksPage() {
    return (
        <DocPage
            category="Resources"
            title="Links"
            summary="Verified project repositories, dataset references, and explicit disclosure of local-only or unpublished links."
        >
            <DocSection title="Project Repositories">
                <p>
                    Repository access is centralized here rather than in the top
                    navigation header. Every URL below is verified directly from
                    files in this repository.
                </p>

                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Resource</th>
                                <th className="px-4 py-3">Description</th>
                                <th className="px-4 py-3">Source in Repo</th>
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
                                <th className="px-4 py-3">Source in Repo</th>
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

            <DocSection title="Local Endpoints & Unconfigured Links">
                <DocTableWrapper>
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-surface-subtle text-xs font-medium text-muted">
                            <tr>
                                <th className="px-4 py-3">Resource</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {missingOrLocalLinks.map((row) => (
                                <tr key={row.item} className="align-top">
                                    <td className="px-4 py-3 font-medium text-foreground">
                                        {row.item}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs text-primary">
                                        {row.status}
                                    </td>
                                    <td className="px-4 py-3 text-muted">
                                        {row.note}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </DocTableWrapper>

                <DocCallout label="Verification Policy">
                    Missing external deployment or publication URLs are
                    explicitly documented above rather than inferred or
                    fabricated.
                </DocCallout>
            </DocSection>
        </DocPage>
    )
}
