// src/features/posts/hooks.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
    listPosts,
    getPost,
    createPost,
    updatePost,
    replacePost,
    deletePost,
    type PostModel,
    type CreatePostDto,
    type UpdatePostDto,
} from "./api"

export const postsKeys = {
    all: ["posts"] as const,
    lists: () => [...postsKeys.all, "list"] as const,
    detail: (id: string) => [...postsKeys.all, "detail", id] as const,
}

// Liste aller Posts
export function usePosts() {
    return useQuery<PostModel[]>({
        queryKey: postsKeys.lists(),
        queryFn: listPosts,
    })
}

// Einzelnen Post laden (für Edit-Route)
export function usePost(id: string) {
    return useQuery<PostModel>({
        queryKey: postsKeys.detail(id),
        queryFn: () => getPost(id),
        enabled: !!id,
    })
}

// CREATE (POST /api/posts)
export function useCreatePost() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (dto: CreatePostDto) => createPost(dto),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: postsKeys.lists() })
        },
    })
}

// PATCH (teilweise aktualisieren)
export function useUpdatePost() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, patch }: { id: string; patch: UpdatePostDto }) =>
            updatePost(id, patch),
        onSuccess: (_data, variables) => {
            qc.invalidateQueries({ queryKey: postsKeys.lists() })
            if (variables?.id) {
                qc.invalidateQueries({ queryKey: postsKeys.detail(variables.id) })
            }
        },
    })
}

// PUT (vollständiges Ersetzen)
export function useReplacePost() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: CreatePostDto }) =>
            replacePost(id, payload),
        onSuccess: (_data, variables) => {
            qc.invalidateQueries({ queryKey: postsKeys.lists() })
            if (variables?.id) {
                qc.invalidateQueries({ queryKey: postsKeys.detail(variables.id) })
            }
        },
    })
}

// DELETE
export function useDeletePost() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => deletePost(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: postsKeys.lists() })
        },
    })
}
