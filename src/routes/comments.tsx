// src/routes/comments.tsx
import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/comments")({
    component: () => <h2 className="text-2xl font-bold">Kommentare</h2>,
})
