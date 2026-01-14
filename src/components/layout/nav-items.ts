// src/components/layout/nav-items.ts
import { FaHome, FaTags, FaUsers, FaRegCommentDots, FaChartBar } from "react-icons/fa"
import { MdDashboardCustomize, MdArticle, MdAddBox, MdSettings, MdRateReview } from "react-icons/md"
export type AppPath =
    | "/"
    | "/dashboard"
    | "/posts"
    | "/posts/new"
    | "/categories"
    | "/comments"
    | "/users"
    | "/analytics"
    | "/settings"
    | "/reviews"


type IconType = React.ComponentType<React.SVGProps<SVGSVGElement> & {size?: number } >

export type NavItem = {
    title: string
    to: AppPath
    icon: IconType
}

export const APP_ITEMS_PRIMARY: NavItem[] = [
    { title: "Home", to: "/", icon: FaHome },
    { title: "Dashboard", to: "/dashboard", icon: MdDashboardCustomize },
    { title: "Beiträge", to: "/posts", icon: MdArticle },
    { title: "Neuen Beitrag", to: "/posts/new", icon: MdAddBox },
    { title: "Review-Queue", to: "/reviews", icon: MdRateReview },
]

export const APP_ITEMS_SECONDARY: NavItem[] = [
    { title: "Kategorien", to: "/categories", icon: FaTags },
    { title: "Kommentare", to: "/comments", icon: FaRegCommentDots },
    { title: "Nutzer", to: "/users", icon: FaUsers },
    { title: "Analytics", to: "/analytics", icon: FaChartBar },
    { title: "Einstellungen", to: "/settings", icon: MdSettings },
]
