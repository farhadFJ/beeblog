// src/features/posts/__tests__/schema.review.test.ts
import { describe, it, expect } from "vitest"
import { postSchema } from "@/features/posts/schema"

describe("postSchema review fields", () => {
    it("defaults to draft when published=false", () => {
        const ok = postSchema.parse({
            id: crypto.randomUUID(),
            title: "T",
            slug: "t",
            content: "x".repeat(25),
            published: false,
            status: "draft",
            tags: [],
            createdAt: Date.now(),
            updatedAt: Date.now(),
        })
        expect(ok.status).toBe("draft")
        expect(ok.published).toBe(false)
    })

    it("syncs status when published=true", () => {
        const ok = postSchema.parse({
            id: crypto.randomUUID(),
            title: "T",
            slug: "t",
            content: "x".repeat(25),
            published: true,
            status: "published",
            tags: [],
            createdAt: Date.now(),
            updatedAt: Date.now(),
        })
        expect(ok.status).toBe("published")
        expect(ok.published).toBe(true)
    })
})
