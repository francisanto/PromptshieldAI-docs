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
        <article className="rounded-[24px] bg-surface p-6 transition-colors hover:bg-[#e2e6d8]">

            <p className="text-sm font-medium text-muted">
                {title}
            </p>

            <h3 className="mt-5 font-serif text-5xl tracking-tight text-primary">
                {value}
            </h3>

            <div className="mt-5 border-t border-[#d5dbca] pt-3">

                <p className="text-xs text-muted">
                    {description}
                </p>

            </div>

        </article>
    )
}