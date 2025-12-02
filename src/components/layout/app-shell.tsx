// src/components/layout/app-shell.tsx
import { PropsWithChildren } from "react"
import { AppNav } from "./app-nav"
import { AppSidebar } from "./app-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppFooter } from "./app-footer"
import { ThemeProvider } from "@/theme/theme-provider"

export function AppShell({ children }: PropsWithChildren) {
   
    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <SidebarProvider>
            <div className="min-h-svh w-full bg-background text-foreground">
                <AppNav />
                <div className="mx-auto flex w-full max-w-8xl gap-4 px-4 py-4">
                    <div className="hidden md:block w-[280px] shrink-0">
                        <div className="sticky top-[56px] h-[calc(90svh-56px)]">
                            <AppSidebar className="h-full" />
                        </div>
                    </div>
                    <main className="min-w-0 flex-1">{children}</main>
                </div>
                <AppFooter />
            </div>
            </SidebarProvider>
        </ThemeProvider>
    )
}
