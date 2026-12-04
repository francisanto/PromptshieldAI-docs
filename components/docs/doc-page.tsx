import type { ReactNode } from "react"

interface DocPageProps {
    category: string
    title: string
    summary?: string
    children?: ReactNode
}

export function DocPage({
    category,
    title,
    summary,
    children,
}: DocPageProps) {
    return (
        <article className="mx-auto max-w-4xl">
            <header className="border-b border-border pb-7">
                <p className="mb-2.5 font-mono text-xs font-medium tracking-wider text-primary uppercase">
                    {category}
                </p>

                <h1 className="font-serif text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl">
                    {title}
                </h1>

                {summary ? (
                    <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-muted">
                        {summary}
                    </p>
                ) : null}
            </header>

            {children ? (
                <div className="divide-y divide-border">{children}</div>
            ) : null}
        </article>
    )
}

interface DocSectionProps {
    id?: string
    title: string
    children: ReactNode
}

export function DocSection({ id, title, children }: DocSectionProps) {
    return (
        <section id={id} className="py-8">
            <h2 className="mb-4 font-serif text-2xl font-medium tracking-tight text-foreground">
                {title}
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
                {children}
            </div>
        </section>
    )
}

interface DocCalloutProps {
    label: string
    children: ReactNode
}

export function DocCallout({ label, children }: DocCalloutProps) {
    return (
        <aside className="border-l-2 border-primary bg-surface-subtle px-4 py-3 text-sm leading-relaxed text-foreground">
            <p className="mb-1 font-mono text-xs font-medium tracking-wide text-primary uppercase">
                {label}
            </p>
            <div className="text-muted">{children}</div>
        </aside>
    )
}

export function DocTableWrapper({ children }: { children: ReactNode }) {
    return (
        <div
            tabIndex={0}
            role="region"
            aria-label="Data table"
            className="overflow-x-auto rounded-md border border-border"
        >
            {children}
        </div>
    )
}
