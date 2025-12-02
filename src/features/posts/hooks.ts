// src/features/posts/hooks.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
    listPosts,
    createPost,
    updatePost,
    type PostModel,
    type CreatePostDto,
    type UpdatePostDto,
} from "./api"

export const postsKeys = {
    all: ["posts"] as const,
    lists: () => [...postsKeys.all, "list"] as const,
    detail: (id: string) => [...postsKeys.all, "detail", id] as const,
}

export function usePosts() {
    return useQuery<PostModel[]>({
        queryKey: postsKeys.lists(),
        queryFn: listPosts,
    })
}

export function useCreatePost() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (dto: CreatePostDto) => createPost(dto),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: postsKeys.all })
        },
    })
}

export function useUpdatePost() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, patch }: { id: string; patch: UpdatePostDto }) =>
            updatePost(id, patch),
        onSuccess: (_data, variables) => {
            qc.invalidateQueries({ queryKey: postsKeys.all })
            if (variables?.id) qc.invalidateQueries({ queryKey: postsKeys.detail(variables.id) })
        },
    })
}
