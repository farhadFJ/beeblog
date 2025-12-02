// src/routes/posts/$id.tsx   → "/posts/:id"
import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/posts/$id")({
    component: () => {
        const { id } = Route.useParams();
        return (
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Post {id}</h2>
                <p> dynamischer ID.</p>
            </div>
        )
    },
})
