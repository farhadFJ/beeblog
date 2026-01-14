// src/routes/posts/index.tsx
import { createFileRoute } from "@tanstack/react-router"
import { usePosts } from "@/features/posts/hooks"
import { useAtom } from "jotai"
import { postsFilterAtom } from "@/state/atoms"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { PostsFilters } from "../../features/posts/components/PostsFilters"
import { StatusBadge } from "../../features/posts/components/StatusBadge"
import { SendForReviewButton } from "../../features/posts/components/SendForReviewButton"
import { PostReviewNote } from "../../features/posts/components/PostReviewNote"
import { EditPostLink, DeletePostButton } from "@/features/posts/components/PostActions"

export const Route = createFileRoute("/posts/")({
    component: PostsPage,
})

export function PostsPage() {
    const { data, isLoading, error } = usePosts()
    const [filter, setFilter] = useAtom(postsFilterAtom)

    if (isLoading) return <div>Loading…</div>
    if (error) return <div className="text-red-400">Fehler beim Laden</div>

    const list = (data ?? [])
        .filter(p => (filter.onlyPublished ? p.published : true))
        .filter(p => (filter.tag ? p.tags?.includes(filter.tag.trim()) : true))

    return (
        <div className="space-y-4">
            <PostsFilters />

            <h2 className="text-2xl font-bold">Posts ({list.length})</h2>
            <ul className="space-y-3">
                {list.map((p) => (
                    <li key={p.id} className="rounded-lg border border-border p-4">
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <h3 className="truncate text-lg font-semibold">{p.title}</h3>
                                    <StatusBadge status={p.status} />
                                </div>
                                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                                    <code className="rounded bg-muted px-1.5 py-0.5">/{p.slug}</code>
                                    <span>{new Date(p.createdAt).toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">

                                <div className="flex shrink-0 items-center gap-2">
                                    <SendForReviewButton id={p.id} status={p.status} />
                                </div>

                            </div>

                            <div className="flex flex-col gap-2">
                                <EditPostLink id={p.id} />
                                <DeletePostButton id={p.id} title={p.title} />
                            </div>

                        </div>

                        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                            {p.content}
                        </p>

                        {p.tags?.length ? (
                            <div className="mt-2 flex flex-wrap gap-1">
                                {p.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                                    >
                                        #{t}
                                    </span>
                                ))}
                            </div>
                        ) : null}
                        <div className="flex  items-center ">
                            {p.status === "draft" && p.reviewNote ? (
                                <PostReviewNote data-testid={`review-note-${p.id}`}
                                    note={p.reviewNote}
                                    className="mt-2"
                                    compact
                                />
                            ) : null}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
