import { cn } from "../../../lib/utils"

export function StatusBadge({ status }: { status: "draft" | "review" | "published" }) {
    const base = "inline-flex item-center rounded px-2 py-0.5 text-xs font-medium"
    const variants: Record<typeof status, string> = {
        draft: "bg-muted text-muted-foreground",
        review: "bg-yellow-500/15 text-yellow-400 ring-1 ring-yellow-500/30",
        published: "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30",
    }
    return <span className={cn(base, variants[status])}>{status}</span>
}