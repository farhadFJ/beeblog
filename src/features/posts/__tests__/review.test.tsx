// src/features/posts/__tests__/review.test.tsx
import { describe, it, beforeEach, expect } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { renderWithProviders } from "@/test/utils"
import { __mockdb, type PostModel } from "@/mocks/handlers"
import { ReviewQueuePage } from "@/routes/reviews"

function seed(posts: PostModel[]) {
    __mockdb.set(posts)
}

describe("Review queue", () => {
    beforeEach(() => {
        __mockdb.reset()
    })

    it("zeigt vorhandene Review-Notiz im Queue-Item", async () => {
        seed([
            {
                id: "p1",
                title: "Beitrag A",
                slug: "beitrag-a",
                content: "Lorem ipsum",
                tags: ["ui"],
                published: false,
                status: "review",
                reviewNote: "Bitte Rechtschreibung prüfen.",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
        ])

        renderWithProviders(<ReviewQueuePage />)

        // Warten, bis das Item da ist
        expect(await screen.findByText(/Beitrag A/i)).toBeInTheDocument()

        // Die Notiz hat role="note" + aria-label="Review-Hinweis"
        const note = await screen.findByRole("note", { name: /review-hinweis/i })
        // Diakritika robust matchen:
        expect(note).toHaveTextContent(/bitte recht.*pr.*fen/i)
    })

    it("Ablehnen: setzt status=draft + reviewNote und entfernt Item aus Queue", async () => {
        seed([
            {
                id: "p2",
                title: "Beitrag B",
                slug: "beitrag-b",
                content: "Lorem ipsum",
                tags: [],
                published: false,
                status: "review",
                reviewNote: "",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
        ])

        renderWithProviders(<ReviewQueuePage />)
        const user = userEvent.setup()

        // Erst sicherstellen, dass die Queue gerendert wurde
        expect(await screen.findByText(/Beitrag B/i)).toBeInTheDocument()

        const noteInput = await screen.findByTestId("review-note-input")
        await user.type(noteInput, "Zu kurz, bitte ausarbeiten.")

        const rejectBtn = await screen.findByTestId("reject-btn")
        await user.click(rejectBtn)

        // Item verschwindet aus der Queue
        await waitFor(() => {
            expect(screen.queryByText(/Beitrag B/i)).not.toBeInTheDocument()
        })

        // Zustand prüfen
        const updated = __mockdb.get().find(p => p.slug === "beitrag-b")!
        expect(updated.status).toBe("draft")
        expect(updated.published).toBe(false)
        expect(updated.reviewNote).toMatch(/ausarbeiten/i)
    })

    it("Freigeben: setzt status=published und entfernt Item aus Queue", async () => {
        seed([
            {
                id: "p3",
                title: "Beitrag C",
                slug: "beitrag-c",
                content: "Lorem ipsum",
                tags: [],
                published: false,
                status: "review",
                reviewNote: "letzte Runde",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
        ])

        renderWithProviders(<ReviewQueuePage />)
        const user = userEvent.setup()

        // Auf Rendering warten
        expect(await screen.findByText(/Beitrag C/i)).toBeInTheDocument()

        const approveBtn = await screen.findByTestId("approve-btn")
        await user.click(approveBtn)

        await waitFor(() => {
            expect(screen.queryByText(/Beitrag C/i)).not.toBeInTheDocument()
        })

        const updated = __mockdb.get().find(p => p.slug === "beitrag-c")!
        expect(updated.status).toBe("published")
        expect(updated.published).toBe(true)
    })
})
