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
        <div className="rounded-xl border border-[#e4e1da] bg-white p-5 transition-colors hover:border-[#c27b58]">
            <p className="text-sm font-medium text-stone-500">
                {title}
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                {value}
            </h2>

            <p className="mt-2 text-xs text-stone-500">
                {description}
            </p>
        </div>
    )
}