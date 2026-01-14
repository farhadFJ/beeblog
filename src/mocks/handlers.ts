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

type CreatePostDto = {
    title: string
    slug: string
    content: string
    tags?: string | string[]
    published?: boolean
    status?: PostStatus
    reviewNote?: string
}
type UpdatePostDto = Partial<CreatePostDto>

// ---------------- persistence (localStorage) ----------------
const STORAGE_KEY = "dev:posts"
let db: PostModel[] = []

function dedupeBySlug(items: PostModel[]) {
    const map = new Map<string, PostModel>()
    for (const p of items) {
        const key = p.slug.trim().toLowerCase()
        const prev = map.get(key)
        if (!prev) {
            map.set(key, p)
            continue
        }
        const prevTime = Date.parse(prev.updatedAt ?? prev.createdAt)
        const curTime = Date.parse(p.updatedAt ?? p.createdAt)
        if (curTime >= prevTime) map.set(key, p)
    }
    return Array.from(map.values())
}

function loadDb() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        const parsed = raw ? (JSON.parse(raw) as PostModel[]) : []
        db = dedupeBySlug(parsed).filter(Boolean)
    } catch {
        db = []
    }
}
function persistDb() {
    try {
        db = dedupeBySlug(db)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
    } catch {
        /* ignore */
    }
}
loadDb()

// ---------------- helpers ----------------
function reconcileStatus(p: PostModel): PostModel {
    if (p.status === "published") p.published = true
    if (p.status === "draft") p.published = false
    if (p.published && p.status !== "published") p.status = "published"
    return p
}

function normalizeTags(input?: string | string[]): string[] | undefined {
    if (Array.isArray(input)) return input
    if (typeof input === "string") {
        return input.split(",").map(t => t.trim()).filter(Boolean)
    }
    return undefined
}

function sortByCreated(at: PostModel[]) {
    return [...at].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

function hasDuplicateTitleOrSlug(title: string, slug: string, exceptId?: string) {
    const t = title.trim().toLowerCase()
    const s = slug.trim().toLowerCase()
    return db.find(
        p =>
            p.id !== exceptId &&
            (p.title.trim().toLowerCase() === t || p.slug.trim().toLowerCase() === s)
    )
}

// ---------------- handlers ----------------
export const handlers = [
    // LIST
    http.get("/api/posts", () => {
        db = dedupeBySlug(db)
        return HttpResponse.json(sortByCreated(db), { status: 200 })
    }),

    // DETAIL
    http.get("/api/posts/:id", ({ params }) => {
        const id = params.id as string
        const found = db.find(p => p.id === id)
        if (!found) return HttpResponse.json({ error: "Not found" }, { status: 404 })
        return HttpResponse.json(found, { status: 200 })
    }),

    // CREATE
    http.post("/api/posts", async ({ request }) => {
        const body = (await request.json()) as CreatePostDto
        const title = (body.title ?? "").trim()
        const slug = (body.slug ?? "").trim().toLowerCase()
        const content = (body.content ?? "").trim()

        if (!title || !slug || content.length < 1) {
            return HttpResponse.json({ error: "Invalid payload" }, { status: 400 })
        }
        if (hasDuplicateTitleOrSlug(title, slug)) {
            return HttpResponse.json({ error: "Titel oder Slug ist bereits vergeben." }, { status: 409 })
        }

        const tags = normalizeTags(body.tags) ?? []
        let status: PostStatus = body.status ?? "draft"
        if (body.published) status = "published"

        const nowIso = new Date().toISOString()
        const created: PostModel = reconcileStatus({
            id: crypto.randomUUID(),
            title,
            slug,
            content,
            tags,
            published: status === "published" || !!body.published,
            status,
            reviewNote: body.reviewNote ?? "",
            createdAt: nowIso,
            updatedAt: nowIso,
        })

        db = [created, ...db]
        persistDb()
        return HttpResponse.json(created, { status: 201 })
    }),

    // PATCH (teilweise)
    http.patch("/api/posts/:id", async ({ params, request }) => {
        const id = params.id as string
        const idx = db.findIndex(p => p.id === id)
        if (idx === -1) return HttpResponse.json({ error: "Not found" }, { status: 404 })

        const patch = (await request.json()) as UpdatePostDto
        const current = db[idx]

        const nextTitle = (patch.title ?? current.title).trim()
        const nextSlug = (patch.slug ?? current.slug).trim().toLowerCase()
        const nextContent = (patch.content ?? current.content).trim()
        if (!nextTitle || !nextSlug || nextContent.length < 1) {
            return HttpResponse.json({ error: "Invalid payload" }, { status: 400 })
        }
        if (hasDuplicateTitleOrSlug(nextTitle, nextSlug, id)) {
            return HttpResponse.json({ error: "Titel oder Slug ist bereits vergeben." }, { status: 409 })
        }

        const nextTags = normalizeTags(patch.tags) ?? current.tags
        let nextPublished =
            typeof patch.published === "boolean" ? patch.published : current.published
        let nextStatus = patch.status ?? current.status

        if (nextStatus === "published") nextPublished = true
        if (nextStatus === "draft") nextPublished = false
        if (nextPublished) nextStatus = "published"

        const updated: PostModel = reconcileStatus({
            ...current,
            ...patch,
            title: nextTitle,
            slug: nextSlug,
            content: nextContent,
            tags: nextTags,
            published: nextPublished,
            status: nextStatus,
            updatedAt: new Date().toISOString(),
        })

        db[idx] = updated
        persistDb()
        return HttpResponse.json(updated, { status: 200 })
    }),

    // PUT (vollständig)
    http.put("/api/posts/:id", async ({ params, request }) => {
        const id = params.id as string
        const idx = db.findIndex(p => p.id === id)
        if (idx === -1) return HttpResponse.json({ error: "Not found" }, { status: 404 })

        const body = (await request.json()) as CreatePostDto
        const title = (body.title ?? "").trim()
        const slug = (body.slug ?? "").trim().toLowerCase()
        const content = (body.content ?? "").trim()

        if (!title || !slug || content.length < 1) {
            return HttpResponse.json({ error: "Invalid payload" }, { status: 400 })
        }
        if (hasDuplicateTitleOrSlug(title, slug, id)) {
            return HttpResponse.json({ error: "Titel oder Slug ist bereits vergeben." }, { status: 409 })
        }

        const tags = normalizeTags(body.tags) ?? []
        let nextStatus: PostStatus = body.status ?? db[idx].status
        let nextPublished = typeof body.published === "boolean" ? body.published : db[idx].published

        if (nextStatus === "published") nextPublished = true
        if (nextStatus === "draft") nextPublished = false
        if (nextPublished) nextStatus = "published"

        const updated: PostModel = reconcileStatus({
            ...db[idx],
            title,
            slug,
            content,
            tags,
            status: nextStatus,
            published: nextPublished,
            reviewNote: body.reviewNote ?? db[idx].reviewNote ?? "",
            updatedAt: new Date().toISOString(),
        })

        db[idx] = updated
        persistDb()
        return HttpResponse.json(updated, { status: 200 })
    }),

    // DELETE
    http.delete("/api/posts/:id", ({ params }) => {
        const id = params.id as string
        const before = db.length
        // filter erstellt ein neues Array und entfernt dabei den Post mit der gewünschten ID
        db = db.filter(p => p.id !== id)
        if (db.length === before) {
            return HttpResponse.json({ error: "Not found" }, { status: 404 })
        }
        persistDb()
        return new HttpResponse(null, { status: 204 })
    }),
]

// ---------------- dev helpers ----------------
export const __mockdb = {
    get: () => db,
    set: (newDb: PostModel[]) => { db = dedupeBySlug(newDb); persistDb() },
    reset: () => { db = []; persistDb() },
}
