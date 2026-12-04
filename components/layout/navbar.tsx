import Link from "next/link"

import {
    ShieldCheck,
    ArrowUpRight,
    BookOpen,
} from "lucide-react"

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background">

            <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-6 lg:px-10">

                {/* Brand */}

                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-3"
                >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-background">
                        <ShieldCheck size={20} strokeWidth={1.8} />
                    </div>

                    <div>
                        <p className="text-lg font-semibold tracking-tight">
                            PromptShield AI
                        </p>

                        <p className="text-[11px] text-muted">
                            Research & Engineering
                        </p>
                    </div>
                </Link>

                {/* Main navigation */}

                <nav className="hidden items-center gap-6 md:flex">

                    <Link
                        href="/"
                        className="flex items-center gap-2 text-sm font-medium text-primary"
                    >
                        <BookOpen size={16} />
                        Documentation
                    </Link>

                    <Link
                        href="/#evaluation"
                        className="text-sm text-muted hover:text-primary"
                    >
                        Research
                    </Link>

                    <Link
                        href="/#workflow"
                        className="hidden text-sm text-muted hover:text-primary lg:block"
                    >
                        System Design
                    </Link>

                </nav>

                {/* External repository */}

                <a
                    href="https://github.com/francisanto/Backend-PromptShield"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center gap-2 rounded-md border border-border bg-surface-subtle px-3.5 py-2 text-sm font-medium text-foreground hover:bg-surface"
                >
                    GitHub
                    <ArrowUpRight size={15} />
                </a>

            </div>
        </header>
    )
}