import { api } from "@/lib/api"
import { PostStatus } from "../../mocks/handlers"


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

export type CreatePostDto = {
    title: string
    slug: string
    content: string
    tags?: string[]
    published?: boolean
    status?: PostStatus
    reviewNote?: string
}

export type UpdatePostDto = Partial<{
    title: string
    slug: string
    content: string
    tags: string[]
    published: boolean
    status: PostStatus
    reviewNote: string
}>


export async function listPosts(): Promise<PostModel[]> {
   const {data} = await api.get<PostModel[]>("/posts")
    return data
}

export async function getPost(id: string): Promise<PostModel> {
    const { data } = await api.get<PostModel>(`/posts/${id}`)
    return data
}


export async function createPost(input: CreatePostDto): Promise<PostModel> {
   const {data} = await api.post<PostModel>("/posts", input)
   return data      
}

// Teil-Update (PATCH)
export async function updatePost(id: string, patch: UpdatePostDto): Promise<PostModel> {
    const { data } = await api.patch<PostModel>(`/posts/${id}`, patch)
    return data
}

// Vollständiges Ersetzen (PUT)
export async function replacePost(id: string, payload: CreatePostDto): Promise<PostModel> {
    const { data } = await api.put<PostModel>(`/posts/${id}`, payload)
    return data
}

// Löschen
export async function deletePost(id: string): Promise<void> {
    await api.delete(`/posts/${id}`)
}

export const postActions = {
    sendForReview: (id: string) =>
        updatePost(id, { status: "review" }),

    publish: (id: string) =>
        updatePost(id, { status: "published", published: true, reviewNote: "" }),

    rejectToDraft: (id: string, note?: string) =>
        updatePost(id, { status: "draft", published: false, reviewNote: note ?? "" }),


}