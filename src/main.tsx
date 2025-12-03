import * as React from "react"
import ReactDOM from "react-dom/client"
import { createRouter, RouterProvider } from "@tanstack/react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { routeTree } from "./routeTree.gen"   // wird vom Plugin generiert
import "./index.css"
import { Toaster } from "sonner"


if (import.meta.env.VITE_USE_MSW === "true") {
    const { worker } = await import("@/mocks/browser")
    await worker.start({
        serviceWorker: { url: "/mockServiceWorker.js" },
        onUnhandledRequest: "bypass",
    })

    if (import.meta.env.DEV) {
        try {
            const saved = localStorage.getItem("dev:posts")
            if (saved) {
                const savedPosts = JSON.parse(saved) as any[]
                const res = await fetch("/api/posts")
                const current = await res.json()
                if (Array.isArray(savedPosts) && current.length === 0) {
                    for (const p of savedPosts) {
                        const payload = {
                            title: p.title,
                            slug: p.slug,
                            content: p.content,
                            tags: Array.isArray(p.tags) ? p.tags : [],
                            published: !!p.published,
                        }
                        await fetch("/api/posts", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(payload),
                        })
                    }
                }
            }
        } catch (e) {
            console.warn("Failed to restore posts from localStorage", e)
        }
    }
}


const router = createRouter({ routeTree })

declare module "@tanstack/react-router" { interface Register { router: typeof router } }

const queryClient = new QueryClient()


ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
            <Toaster richColors position="bottom-right" />
        </QueryClientProvider>
    </React.StrictMode>  
)
