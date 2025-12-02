// src/routes/analytics.tsx
import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/analytics")({
    component: () => <h2 className="text-2xl font-bold">Analytics</h2>,
})
