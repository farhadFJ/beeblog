// src/routes/dashboard.tsx
import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/dashboard")({
    component: () => <h2 className="text-2xl font-bold">Dashboard</h2>,
})
