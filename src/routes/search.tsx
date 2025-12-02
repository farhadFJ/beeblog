// src/routes/search.tsx
import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"
import { useEffect, useMemo, useRef } from "react"
import { usePosts } from "@/features/posts/hooks"
import { useAtom } from "jotai"
import { searchAtom } from "@/state/atoms"

const SearchSchema = z.object({
    q: z.string().optional().default(""),
})

export const Route = createFileRoute("/search")({
    validateSearch: (s) => SearchSchema.parse(s),
    component: SearchPage,
})

function normalize(s: string) {
    return s.toLowerCase().normalize("NFKD")
}

function SearchPage() {
    const { data, isLoading, error } = usePosts()

    // ✅ Such-Parameter direkt typ-sicher aus der Route lesen
    const { q: qParam = "" } = Route.useSearch()

    const [q, setQ] = useAtom(searchAtom)

    // URL -> Atom synchronisieren (wenn man z.B. direkt /search?q=... aufruft)
    const didInitRef = useRef(false)
    useEffect(() => {
        if (!didInitRef.current) {
            setQ(qParam)
            didInitRef.current = true
        }
    }, [qParam, setQ])

    const list = useMemo(() => {
        const qn = normalize(q).trim()
        if (!qn) return data ?? []

        return (data ?? []).filter((p) => {
            const title = normalize(p.title)
            const content = normalize(p.content)
            const tags = (p.tags ?? []).map(normalize).join(" ")
            return (
                title.includes(qn) ||
                content.includes(qn) ||
                tags.includes(qn) ||
                normalize(p.slug).includes(qn)
            )
        })
    }, [data, q])

    if (isLoading) return <div>Loading…</div>
    if (error) return <div className="text-red-400">Fehler beim Laden</div>

    return (
        <div className="space-y-4">
            <div className="flex items-end justify-between gap-3">
                <h2 className="text-2xl font-bold">
                    Suche{q ? `: „${q}”` : ""} — {list.length} Ergebnis
                    {list.length === 1 ? "" : "se"}
                </h2>
            </div>

            <ul className="space-y-3">
                {list.map((p) => (
                    <li key={p.id} className="rounded-lg border border-border p-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold">{p.title}</h3>
                            <span className="text-xs text-muted-foreground">
                                {new Date(p.createdAt).toLocaleString()}
                            </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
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
                    </li>
                ))}
            </ul>
        </div>
    )
}
