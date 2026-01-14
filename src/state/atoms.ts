import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'
import { PostStatus } from '../mocks/handlers'

// Globale Suche (Navbar)
export const searchAtom = atomWithStorage<string>("ui:search", "")

export type PostFilter = {
    onlyPublished: boolean
    tag?: string 
}

export const DEFAULT_POSTS_FILTER: PostFilter = {
    onlyPublished: false,
    tag: "",
}

export const postsFilterAtom = atomWithStorage<PostFilter>(
    "ui:posts-filter",
    DEFAULT_POSTS_FILTER
)

export type User = {
    id: string
    name: string
    email: string
    imageUrl?: string
    roles?: string[]
}

export const currentUserAtom = atomWithStorage<User | null>("auth:user", null)
export const userNameAtom = atom((get) => get(currentUserAtom)?.name ?? "")
export const userInitialsAtom = atom((get) => {
    const n = get(currentUserAtom)?.name ?? ""
    return n
        .split(" ")
        .map((s) => s[0]?.toUpperCase())
        .slice(0, 2)
        .join("") || "U"
}) 


// Draft für "Neuer Beitrag" (falls Route verlassen wird)
export type PostDraft = {
    title: string,
    slug: string,
    content: string,
    tags: string,
    published: boolean,
}

export const postDraftAtom = atomWithStorage<PostDraft>("ui:post-draft", {
    title: "",
    slug: "",
    content: "",
    tags: "",
    published: false,
})

export const mobileSidebarOpenAtom = atom(false)