import {
    ShieldCheck,
    LayoutDashboard,
    Network,
    BrainCircuit,
    Database,
    ChartNoAxesCombined,
    FlaskConical,
    Terminal,
} from "lucide-react"

function GithubIcon({ size = 24, className }: { size?: number; className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
    )
}

const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Architecture", icon: Network },
    { name: "AI Models", icon: BrainCircuit },
    { name: "Datasets", icon: Database },
    { name: "Evaluation", icon: ChartNoAxesCombined },
    { name: "Experiments", icon: FlaskConical },
    { name: "API Reference", icon: Terminal },
]

export default function Sidebar() {
    return (
        <aside className="w-64 min-h-screen bg-[#f0eee6] border-r border-[#e4e1da] p-4 flex flex-col">

            <div className="flex items-center gap-3 px-2 py-4">
                <ShieldCheck size={28} className="text-[#c27b58]" />

                <div>
                    <h1 className="font-semibold">PromptShield AI</h1>
                    <p className="text-xs text-stone-500">
                        Engineering Docs
                    </p>
                </div>
            </div>

            <p className="text-xs text-stone-500 font-medium mt-8 mb-3 px-3">
                WORKSPACE
            </p>

            <nav className="space-y-1">
                {navigation.map((item) => (
                    <button
                        key={item.name}
                        className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-left transition-colors
              ${item.name === "Overview"
                                ? "bg-[#e4e1d7] font-medium"
                                : "hover:bg-[#e8e5dc]"
                            }`}
                    >
                        <item.icon size={18} />
                        {item.name}
                    </button>
                ))}
            </nav>

            <div className="mt-auto pt-8">
                <a
                    href="https://github.com/francisanto/PromptshieldAI-docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-3 py-3 text-sm text-stone-600"
                >
                    <GithubIcon size={18} />
                    GitHub Repository
                </a>
            </div>

        </aside>
    )
}