// src/routes/settings.tsx
import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/settings")({
    component: () => <h2 className="text-2xl font-bold">Einstellungen</h2>,
})
