export interface NavItem {
    title: string
    href: string
}

export interface NavSection {
    title: string
    items: NavItem[]
}

export const SIDEBAR_SECTIONS: NavSection[] = [
    {
        title: "Introduction",
        items: [
            { title: "Project Overview", href: "/" },
            { title: "Problem Statement", href: "/problem-statement" },
            { title: "Proposed Solution", href: "/proposed-solution" },
        ],
    },
    {
        title: "Engineering",
        items: [
            { title: "System Architecture", href: "/system-architecture" },
            { title: "Machine Learning", href: "/machine-learning" },
            { title: "Datasets", href: "/datasets" },
        ],
    },
    {
        title: "Research & Results",
        items: [
            { title: "Model Evaluation", href: "/model-evaluation" },
            { title: "Experiments", href: "/experiments" },
        ],
    },
    {
        title: "Resources",
        items: [
            { title: "Collection", href: "/resources/collection" },
            { title: "References", href: "/resources/references" },
            { title: "Links", href: "/resources/links" },
        ],
    },
]

export const TOP_NAV_ITEMS = [
    {
        label: "Documentation",
        href: "/",
        matchPrefixes: ["/", "/problem-statement", "/proposed-solution", "/resources"],
    },
    {
        label: "Research",
        href: "/model-evaluation",
        matchPrefixes: ["/model-evaluation", "/experiments"],
    },
    {
        label: "System Design",
        href: "/system-architecture",
        matchPrefixes: ["/system-architecture", "/machine-learning", "/datasets"],
    },
]

export function isTopNavActive(pathname: string, prefixes: string[]): boolean {
    return prefixes.some((prefix) =>
        prefix === "/" ? pathname === "/" : pathname.startsWith(prefix)
    )
}

export function getActivePageTitle(pathname: string): string {
    for (const section of SIDEBAR_SECTIONS) {
        const match = section.items.find((item) => item.href === pathname)
        if (match) {
            return match.title
        }
    }
    return "Documentation"
}

