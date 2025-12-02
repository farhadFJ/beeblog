// src/routes/posts/new.tsx
import { createFileRoute } from "@tanstack/react-router"
import { PostCreateForm } from "@/features/posts/PostCreateForm"


export const Route = createFileRoute("/posts/new")({
    component: () => (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Neuen Beitrag erstellen</h2>
            <PostCreateForm />
        </div>
    )
       
})
