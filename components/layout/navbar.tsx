"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShieldCheck } from "lucide-react"

const navItems = [
    { label: "Documentation", href: "/" },
    { label: "Research", href: "/#evaluation" },
    { label: "System Design", href: "/#workflow" },
]

export default function Navbar() {
    const pathname = usePathname()

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background">
            <div className="mx-auto flex min-h-16 max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2.5 lg:px-10">
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-2.5 rounded-md py-1"
                >
                    <ShieldCheck
                        size={20}
                        strokeWidth={1.75}
                        className="text-primary"
                        aria-hidden="true"
                    />
                    <span className="text-base font-semibold tracking-tight text-foreground">
                        PromptShield AI
                    </span>
                    <span className="hidden border-l border-border-strong pl-2.5 text-xs text-muted sm:inline">
                        Engineering &amp; Research
                    </span>
                </Link>

                <nav
                    aria-label="Primary navigation"
                    className="flex items-center gap-5 sm:gap-7"
                >
                    {navItems.map((item) => {
                        const isActive =
                            item.href === "/" && pathname === "/"

                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                className={`border-b-2 py-1 text-sm whitespace-nowrap ${
                                    isActive
                                        ? "border-primary font-medium text-primary"
                                        : "border-transparent text-muted hover:text-foreground"
                                }`}
                            >
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>
            </div>
        </header>
    )
}
