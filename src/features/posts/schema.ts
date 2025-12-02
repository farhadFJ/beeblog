
import { type } from "@testing-library/user-event/dist/cjs/utility/type.js"
import { z } from "zod"



export const postStatusEnum = z.enum(["draft", "review", "published"])
export type PostFormInput = z.input<typeof postFormSchema>
export type PostFormData = z.output<typeof postFormSchema>
export type PostInput = z.infer<typeof postSchema>


//  Domain/Backend-Schema
export const postSchema = z.object({
    id: z.string().uuid().optional(),
    title: z.string().min(1).max(200),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    content: z.string().min(20),
    published: z.boolean().default(false),
    status: postStatusEnum.default("draft"),
    reviewNote: z.string().optional().default(""),
    tags: z.array(z.string()).optional(),
    createdAt: z.number().default(() => Date.now()),
    updatedAt: z.number().default(() => Date.now())
})



export const postFormSchema = z.object({
    title: z.string().min(3, "Mind. 3 Zeichen").max(200),
    slug: z.string().regex(/^[a-z0-9-]+$/, "Nur Kleinbuchstaben, Zahlen, Bindestrich"),
    content: z.string().min(20, "Mind. 20 Zeichen"),
    tags: z.string().default(""),
    published: z.boolean().default(false),
    status: postStatusEnum.optional(),
    reviewNote: z.string().optional(),
})

export const postUpdateSchema = z.object({
    title: z.string().min(3).max(200),
    slug: z.string().regex(/^[a-z0-9-]+$/).optional(),
    content: z.string().min(20).optional(),
    tags: z.array(z.string()).optional(),
    published: z.boolean().optional(),
    status: postStatusEnum.optional(),
    reviewNote: z.string().optional(),
})
export type PostUpdateInput = z.infer<typeof postUpdateSchema>