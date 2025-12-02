// src/components/layout/app-sidebar.tsx
import { Link, useRouterState } from "@tanstack/react-router"
import {
    Sidebar as ShSidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { APP_ITEMS_PRIMARY, APP_ITEMS_SECONDARY, type AppPath } from "./nav-items"

type Props = { className?: string; mode?: "sidebar" | "sheet" }

export function AppSidebar({ className, mode = "sidebar" }: Props) {
    const { location } = useRouterState()
    const path = location.pathname as AppPath

    const renderGroup = (label: string, items: typeof APP_ITEMS_PRIMARY) => (
        <SidebarGroup>
            <SidebarGroupLabel>{label}</SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    {items.map((item) => {
                        const active = path === item.to || (item.to !== "/" && path.startsWith(item.to))
                        return (
                            <SidebarMenuItem key={item.to}>
                                <SidebarMenuButton asChild isActive={active}
                                    className={cn(
                                        "text-muted-foreground ",
                                        "data-[active=true]:bg-accent/20 data-[active=true]:text-foreground",
                                        "focus-visible:ring-2 ring-brand"
                                    )}
                                >
                                    <Link to={item.to as AppPath} className="gap-2">
                                        <item.icon className="size-4" />
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        )
                    })}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    )

    return (
        <ShSidebar className={cn(
            "bg-sidebar text-sidebar-foreground border-sidebar-border",
            mode === "sheet" && "border-0",
            className
        )}
        >
            <SidebarContent>
                <div className="h-full" >
                    <div className="my-14">
                        {renderGroup("Application", APP_ITEMS_PRIMARY)}
                        <Separator className="my-2" />
                        {renderGroup("Manage", APP_ITEMS_SECONDARY)}
                    </div>
                </div>
               
            </SidebarContent>
        </ShSidebar>
    )
}
