interface MetricCardProps {
    title: string
    value: string
    description: string
}

export default function MetricCard({
    title,
    value,
    description,
}: MetricCardProps) {
    return (
        <article className="rounded-lg border border-border bg-surface-subtle p-5 transition-colors hover:bg-surface">
            <p className="text-xs font-medium tracking-wide text-muted uppercase">
                {title}
            </p>

            <p className="mt-3 font-serif text-3xl font-medium tracking-tight text-primary">
                {value}
            </p>

            <div className="mt-4 border-t border-border pt-3">
                <p className="text-xs leading-relaxed text-muted">
                    {description}
                </p>
            </div>
        </article>
    )
}
