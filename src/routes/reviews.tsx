// src/routes/reviews.tsx
import { createFileRoute, Link } from "@tanstack/react-router"
import { usePosts } from "@/features/posts/hooks"
import { StatusBadge } from "@/features/posts/components/StatusBadge"
import { SendForReviewButton } from "@/features/posts/components/SendForReviewButton"
import { ReviewActions } from "../features/posts/components/ReviewActions"
import { PostReviewNote } from "../features/posts/components/PostReviewNote"

export const Route = createFileRoute("/reviews")({
    component: ReviewQueuePage,
})

export function ReviewQueuePage() {
    const { data, isLoading, error } = usePosts()

    if (isLoading) return <div>Loading…</div>
    if (error) return <div className="text-red-400">Fehler beim Laden</div>

    const list = (data ?? []).filter((p) => p.status === "review")

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-bold">Review-Queue ({list.length})</h2>
            </div>

            {list.length === 0 ? (
                <div className="rounded-lg border border-border p-6 text-sm text-muted-foreground">
                    Keine Beiträge zur Prüfung vorhanden.
                </div>
            ) : (
                <ul className="space-y-3">
                    {list.map((p) => (
                        <li key={p.id} className="rounded-lg border border-border p-4">
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                        <h3 className="truncate text-lg font-semibold">{p.title}</h3>
                                        <StatusBadge status={p.status} />
                                    </div>
                                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                        <code className="rounded bg-muted px-1.5 py-0.5">/{p.slug}</code>
                                        <span>{new Date(p.createdAt).toLocaleString()}</span>
                                        {p.tags?.length ? (
                                            <span className="inline-flex items-center gap-1">
                                                {p.tags.map((t) => (
                                                    <span
                                                        key={t}
                                                        className="rounded bg-muted px-1.5 py-0.5 text-[11px]"
                                                    >
                                                        #{t}
                                                    </span>
                                                ))}
                                            </span>
                                        ) : null}
                                    </div>
                                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                                        {p.content}
                                    </p>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <div className="flex shrink-0 items-center gap-2">
                                        <ReviewActions id={p.id} />
                                    </div>
                                    <div className="flex w-full">
                                        <PostReviewNote data-testid="review-note" note={p.reviewNote} className="mt-3" compact />
                                     </div>
                                </div>

                            </div>

                           
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
