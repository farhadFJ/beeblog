// src/routes/categories.tsx
import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/categories")({
    component: () => <h2 className="text-2xl font-bold">Kategorien</h2>,
})
