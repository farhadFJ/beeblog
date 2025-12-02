// src/mocks/handlers.ts
import { http, HttpResponse } from "msw"

export type PostStatus = "draft" | "review" | "published"

export type PostModel = {
    id: string
    title: string
    slug: string
    content: string
    published: boolean
    status: PostStatus
    reviewNote?: string
    tags?: string[]
    createdAt: string
    updatedAt?: string
}

/**  DTOs NICHT per Intersection aus PostModel ableiten */
type CreatePostDto = {
    title: string
    slug: string
    content: string
    tags?: string | string[]
    published?: boolean
    status?: PostStatus
    reviewNote?: string
}

type UpdatePostDto = {
    title?: string
    slug?: string
    content?: string
    tags?: string | string[]
    published?: boolean
    status?: PostStatus
    reviewNote?: string
}

let db: PostModel[] = []

function reconcileStatus(p: PostModel): PostModel {
    if (p.published && p.status !== "published") p.status = "published"
    if (p.status === "draft" && p.published) p.published = false
    return p
}

export const handlers = [
    http.get("/api/posts", () => {
        const sorted = [...db].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        return HttpResponse.json(sorted, { status: 200 })
    }),

    http.get("/api/posts/:id", ({ params }) => {
        const id = params.id as string
        const found = db.find(p => p.id === id)
        if (!found) return HttpResponse.json({ error: "Not found" }, { status: 404 })
        return HttpResponse.json(found, { status: 200 })
    }),

    // CREATE
    http.post("/api/posts", async ({ request }) => {
        const body = (await request.json()) as CreatePostDto

        const tags: string[] = Array.isArray(body.tags)
            ? body.tags
            : (body.tags ?? "")
                .toString()
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)

        const status: PostStatus =
            body.published ? "published" : body.status ?? "draft"

        const nowIso = new Date().toISOString()
        const created: PostModel = reconcileStatus({
            id: crypto.randomUUID(),
            title: body.title ?? "",
            slug: body.slug ?? "",
            content: body.content ?? "",
            tags,
            published: status === "published" || Boolean(body.published),
            status,
            reviewNote: body.reviewNote ?? "",
            createdAt: nowIso,
            updatedAt: nowIso,
        })

        if (!created.title || !created.slug || created.content.length < 1) {
            return HttpResponse.json({ error: "Invalid payload" }, { status: 400 })
        }

        db = [created, ...db]
        return HttpResponse.json(created, { status: 201 })
    }),

    // PATCH / UPDATE
    http.patch("/api/posts/:id", async ({ params, request }) => {
        const id = params.id as string
        const idx = db.findIndex(p => p.id === id)
        if (idx === -1) return HttpResponse.json({ error: "Not found" }, { status: 404 })

        const patch = (await request.json()) as UpdatePostDto

        let nextTags: string[] | undefined = db[idx].tags
        if (Array.isArray(patch.tags)) {
            nextTags = patch.tags
        } else if (typeof patch.tags === "string") {
            nextTags = patch.tags
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
        }

        let nextPublished =
            typeof patch.published === "boolean" ? patch.published : db[idx].published
        let nextStatus = patch.status ?? db[idx].status

        // Business-Logik: Status/Published synchronisieren
        if (nextStatus === "published") nextPublished = true
        if (nextStatus === "draft") nextPublished = false
        if (nextPublished) nextStatus = "published"

        const updated: PostModel = reconcileStatus({
            ...db[idx],
            ...patch,
            tags: nextTags,
            published: nextPublished,
            status: nextStatus,
            updatedAt: new Date().toISOString(),
        })

        if (!updated.title || !updated.slug || updated.content.length < 1) {
            return HttpResponse.json({ error: "Invalid payload" }, { status: 400 })
        }

        db[idx] = updated
        return HttpResponse.json(updated, { status: 200 })
    }),
]

export const __mockdb = {
    get: () => db,
    set: (newDb: PostModel[]) => { db = newDb },
    reset: () => { db = [] },
}
