import { describe, it, expect } from "vitest"
import { postFormSchema } from "@/features/posts/schema"

describe("postFormSchema", () => {
    it("accepts valid input", () => {
        const ok = postFormSchema.safeParse({
            title: "Hello",
            slug: "hello-world",
            content: "Dies ist ein ausreichend langer Inhalt für den Test.",
            tags: "react, ui",
            published: false,
        })
        expect(ok.success).toBe(true)
    })

    it("rejects short content", () => {
        const bad = postFormSchema.safeParse({
            title: "Hi",
            slug: "hi",
            content: "zu kurz",
            tags: "",
            published: false,
        })
        expect(bad.success).toBe(false)
    })
})
