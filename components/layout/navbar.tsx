import Link from "next/link"

import {
    ShieldCheck,
    ArrowUpRight,
    BookOpen,
    Presentation,
} from "lucide-react"

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">

            <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between gap-6 px-5 lg:px-8">

                {/* Brand */}

                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-3"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
                        <ShieldCheck size={23} />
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
                    className="flex shrink-0 items-center gap-2 rounded-full bg-surface px-4 py-2.5 text-sm font-medium hover:bg-[#dce3d0]"
                >
                    GitHub
                    <ArrowUpRight size={15} />
                </a>

            </div>
        </header>
    )
}