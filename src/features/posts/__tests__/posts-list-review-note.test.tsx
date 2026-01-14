import { describe, it, beforeEach, expect } from "vitest"
import { screen } from "@testing-library/react"
import { renderWithProviders } from "@/test/utils"
import { __mockdb, type PostModel } from "@/mocks/handlers"
import {  PostsPage } from "@/routes/posts/index" 

function seed(posts: PostModel[]) {
    __mockdb.set(posts)
}

describe("Posts index: Review-Notiz bei Drafts", () => {
    beforeEach(() => {
        __mockdb.reset()
    })

    it("zeigt reviewNote, wenn status=draft und reviewNote gesetzt ist", async () => {
        seed([
            {
                id: "p10",
                title: "Nach Ablehnung",
                slug: "nach-ablehnung",
                content: "Lorem",
                tags: ["react"],
                published: false,
                status: "draft",
                reviewNote: "Bitte Quellenangaben ergänzen.",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
            {
                id: "p11",
                title: "Normaler Draft ohne Note",
                slug: "draft-ohne-note",
                content: "Lorem",
                tags: [],
                published: false,
                status: "draft",
                reviewNote: "",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
        ])

        renderWithProviders(<PostsPage />)

        expect(await screen.findByText(/Nach Ablehnung/i)).toBeInTheDocument()
        expect(screen.getByTestId("review-note-p10")).toHaveTextContent(/Quellenangaben/i)

        expect(await screen.findByText(/Normaler Draft ohne Note/i)).toBeInTheDocument()
        expect(screen.queryByTestId("review-note-p11")).toBeNull()
    })
})
