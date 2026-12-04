import Link from "next/link"

import {
    BookOpen,
    Target,
    Workflow,
    Network,
    BrainCircuit,
    ShieldCheck,
    Layers,
    WandSparkles,
    Database,
    ChartNoAxesCombined,
    FlaskConical,
    ClipboardCheck,
    Terminal,
    FileText,
    ArrowUpRight,
} from "lucide-react"

const sections = [
    {
        title: "Introduction",
        items: [
            { name: "Project overview", icon: BookOpen, href: "/" },
            { name: "Problem statement", icon: Target, href: "/#problem" },
            { name: "Proposed solution", icon: Workflow, href: "/#workflow" },
        ],
    },
    {
        title: "Engineering",
        items: [
            { name: "System architecture", icon: Network },
            { name: "Machine learning", icon: BrainCircuit },
            { name: "Security analysis", icon: ShieldCheck },
            { name: "Model comparison", icon: Layers },
            { name: "Prompt optimization", icon: WandSparkles },
            { name: "Datasets", icon: Database },
        ],
    },
    {
        title: "Research & Results",
        items: [
            {
                name: "Model evaluation",
                icon: ChartNoAxesCombined,
                href: "/#evaluation",
            },
            { name: "Experiments", icon: FlaskConical },
            { name: "System verification", icon: ClipboardCheck },
        ],
    },
    {
        title: "Resources",
        items: [
            { name: "API & CLI reference", icon: Terminal },
            { name: "Limitations", icon: FileText },
            { name: "References", icon: BookOpen },
        ],
    },
]

export default function Sidebar() {
    return (
        <aside className="sidebar-scroll sticky top-16 hidden h-[calc(100dvh-4rem)] w-64 shrink-0 flex-col overflow-y-auto border-r border-border px-4 py-8 md:flex">

            <div className="space-y-7">

                {sections.map((section) => (
                    <section key={section.title}>

                        <h2 className="mb-3 px-3 text-xs font-semibold tracking-wide text-muted">
                            {section.title}
                        </h2>

                        <nav className="space-y-1">

                            {section.items.map((item) => {
                                const active = item.href === "/"

                                const className = `
                                    flex w-full items-center gap-3
                                    rounded-md px-3 py-2
                                    text-left text-[13px]
                                    ${active
                                        ? "bg-primary-light font-medium text-primary"
                                        : "text-foreground hover:bg-surface"
                                    }
                                `

                                const content = (
                                    <>
                                        <item.icon size={17} strokeWidth={1.7} />
                                        {item.name}
                                    </>
                                )

                                return item.href ? (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={className}
                                    >
                                        {content}
                                    </Link>
                                ) : (
                                    <span
                                        key={item.name}
                                        className={`${className} opacity-60`}
                                    >
                                        {content}
                                    </span>
                                )
                            })}

                        </nav>
                    </section>
                ))}

            </div>

            <div className="mt-auto pt-8">

                <div className="border-t border-border pt-5">

                    <a
                        href="https://github.com/francisanto/PromptshieldAI-docs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-muted hover:bg-surface hover:text-foreground"
                    >
                        Project repository
                        <ArrowUpRight size={15} />
                    </a>

                    <p className="mt-4 px-3 text-xs leading-relaxed text-muted">
                        PromptShield AI
                        <br />
                        Final Project Documentation
                    </p>

                </div>
            </div>

        </aside>
    )
}