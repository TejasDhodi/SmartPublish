import { CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { type NicheOption } from "./schema"

interface NicheCardProps {
    niche: NicheOption
    selected: boolean
    onSelect: (id: string) => void
}

export default function NicheCard({ niche, selected, onSelect }: NicheCardProps) {
    const Icon = niche.icon

    return (
        <button
            type="button"
            onClick={() => onSelect(niche.id)}
            className={cn(
                "relative p-4 rounded-xl transition-all duration-200 cursor-pointer group",
                selected
                    ? "niche-card-selected"
                    : "niche-card hover:border-[var(--border-color-hover)] hover:[background:var(--bg-glass-hover)]"
            )}
        >
            <div className="flex flex-col items-center gap-2 text-center">
                <Icon
                    size={24}
                    className={cn(
                        "transition-all duration-200 group-hover:scale-110",
                        selected ? "text-[var(--accent-purple)]" : "text-[var(--text-muted)]"
                    )}
                />
                <span
                    className={cn(
                        "text-sm font-medium",
                        selected ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                    )}
                >
                    {niche.label}
                </span>
            </div>
            {selected && (
                <div className="absolute top-2 right-2">
                    <CheckCircle size={14} className="text-[var(--accent-purple)]" />
                </div>
            )}
        </button>
    )
}
