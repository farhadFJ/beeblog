import { describe, it, expect } from "vitest"
import { fireEvent, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { renderWithProviders } from "@/test/utils"
import { PostCreateForm } from "@/features/posts/PostCreateForm"
import { user } from "../../../test/setup"

describe("<PostCreateForm />", () => {
    it("zeigt Validierungsfehler, wenn das Formular ohne Eingaben abgeschickt wird", async () => {
        renderWithProviders(<PostCreateForm />)
        await user.click(screen.getByRole("button", { name: /speichern/i }))
        expect(await screen.findAllByText(/mind\./i)).toHaveLength(2) 
    })

    it("speichert erfolgreich (MSW POST) und leert das Formular", async () => {
        renderWithProviders(<PostCreateForm />)

        await user.type(screen.getByLabelText(/titel/i), "Mein Testpost")
        await user.type(screen.getByLabelText(/slug/i), "mein-testpost")
        fireEvent.input(screen.getByLabelText(/inhalt/i), {
            target: { value: "a".repeat(30) } 
        })
        await user.type(screen.getByLabelText(/tags/i), "react, ui")

        await user.click(screen.getByRole("button", { name: /speichern/i }))

        // nach Erfolg sollten Inputs geleert sein
        expect(await screen.findByLabelText(/titel/i)).toHaveValue("")
        expect(screen.getByLabelText(/slug/i)).toHaveValue("")
        expect(screen.getByLabelText(/inhalt/i)).toHaveValue("")
        expect(screen.getByLabelText(/tags/i)).toHaveValue("")
    })
})
