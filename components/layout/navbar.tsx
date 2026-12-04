import { BookOpen } from "lucide-react"

export default function Navbar() {
    return (
        <header className="h-16 border-b border-[#e4e1da] flex items-center justify-between px-8">

            <div className="text-sm text-stone-500">
                Engineering / Overview
            </div>

            <div className="flex items-center gap-2 text-sm text-stone-600">
                <BookOpen size={18} />
                Documentation
            </div>

        </header>
    )
}
