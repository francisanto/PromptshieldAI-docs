"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

import {
    SIDEBAR_SECTIONS,
    getActivePageTitle,
} from "../../lib/navigation"

function SidebarNavList({
    pathname,
    onNavigate,
}: {
    pathname: string
    onNavigate?: () => void
}) {
    return (
        <div className="space-y-5">
            {SIDEBAR_SECTIONS.map((section) => (
                <section key={section.title} aria-label={section.title}>
                    <h2 className="mb-1.5 px-3 font-mono text-[11px] font-medium tracking-wider text-muted uppercase">
                        {section.title}
                    </h2>

                    <ul className="space-y-0.5">
                        {section.items.map((item) => {
                            const active = pathname === item.href

                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={onNavigate}
                                        aria-current={active ? "page" : undefined}
                                        className={`block border-l-2 py-1.5 pr-3 pl-3 text-[13.5px] leading-snug ${
                                            active
                                                ? "border-primary bg-primary-light/65 font-medium text-primary"
                                                : "border-transparent text-muted hover:border-border-strong hover:bg-surface/65 hover:text-foreground"
                                        }`}
                                    >
                                        {item.title}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </section>
            ))}
        </div>
    )
}

export default function Sidebar() {
    const pathname = usePathname()
    const [openForPath, setOpenForPath] = useState<string | null>(null)
    const mobileOpen = openForPath === pathname
    const activeTitle = getActivePageTitle(pathname)

    return (
        <>
            {/* Mobile collapsible documentation navigation */}
            <div
                className="border-b border-border bg-background md:hidden"
                onKeyDown={(event) => {
                    if (event.key === "Escape" && mobileOpen) {
                        setOpenForPath(null)
                    }
                }}
            >
                <div className="px-6 py-2.5">
                    <button
                        type="button"
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-doc-nav"
                        onClick={() =>
                            setOpenForPath(mobileOpen ? null : pathname)
                        }
                        className="flex w-full items-center justify-between rounded-md border border-border bg-surface-subtle px-3 py-2 text-left text-sm text-foreground"
                    >
                        <span className="truncate">
                            <span className="text-muted">Section: </span>
                            <span className="font-medium text-primary">
                                {activeTitle}
                            </span>
                        </span>
                        {mobileOpen ? (
                            <ChevronUp
                                size={16}
                                className="shrink-0 text-muted"
                                aria-hidden="true"
                            />
                        ) : (
                            <ChevronDown
                                size={16}
                                className="shrink-0 text-muted"
                                aria-hidden="true"
                            />
                        )}
                    </button>

                    {mobileOpen && (
                        <nav
                            id="mobile-doc-nav"
                            aria-label="Documentation navigation"
                            className="mt-3 pb-2"
                        >
                            <SidebarNavList
                                pathname={pathname}
                                onNavigate={() => setOpenForPath(null)}
                            />
                        </nav>
                    )}
                </div>
            </div>

            {/* Desktop documentation sidebar */}
            <aside
                aria-label="Documentation sidebar"
                className="sidebar-scroll sticky top-16 hidden h-[calc(100dvh-4rem)] w-60 shrink-0 overflow-y-auto border-r border-border px-3 py-7 md:block"
            >
                <nav aria-label="Documentation navigation">
                    <SidebarNavList pathname={pathname} />
                </nav>
            </aside>
        </>
    )
}
