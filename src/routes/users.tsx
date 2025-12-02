// src/routes/users.tsx
import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/users")({
    component: () => <h2 className="text-2xl font-bold">Nutzer</h2>,
})
