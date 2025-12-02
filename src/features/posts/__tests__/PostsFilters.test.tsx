import { describe, it, expect } from "vitest";
import { renderWithProviders } from "../../../test/utils";
import { PostsFilters } from "../components/PostsFilters";
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event";
import { Provider, createStore, getDefaultStore } from "jotai";
import { DEFAULT_POSTS_FILTER, postsFilterAtom } from "../../../state/atoms";
import { user } from "../../../test/setup";


describe("<PostsFilters />", () => {
    it("ändert Atom bei Interaktion und setzt mit Reset zurück", async () => {
        
        const store = createStore()
        renderWithProviders(<PostsFilters />, { store })


        const checkbox = screen.getByRole("checkbox")
        await user.click(checkbox)

        const input = screen.getByPlaceholderText(/z\.b\. react/i)
        await user.type(input, "ui")

        // Atome prüfen
    
        expect(store.get(postsFilterAtom)).toEqual({ onlyPublished: true, tag: "ui" })

        // Reset
        await user.click(screen.getByRole("button", { name: /reset/i }))
        expect(store.get(postsFilterAtom)).toEqual(DEFAULT_POSTS_FILTER)

     


    })
})