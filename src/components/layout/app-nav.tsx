// src/components/layout/app-nav.tsx
import { Link, useNavigate, useRouterState } from "@tanstack/react-router"
import { AiOutlineMenu } from 'react-icons/ai';
import { BiSearch } from 'react-icons/bi';
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { SidebarTrigger } from "@/components/ui/sidebar"   
import { AppSidebar } from "./app-sidebar"
import { SetStateAction, useEffect, useRef, useState } from "react"
import { Input } from "../ui/input"
import { UserMenu } from "./user-menu"
import { BRAND } from "@/config/brand"
import { BrandWordmark } from "../brand/BrandWordmark"
import { ModeToggle } from "@/components/layout/mode-toggle"
import { useAtom } from "jotai"
import { searchAtom } from "@/state/atoms"
import { RxCross2 } from "react-icons/rx"


function isEditableTarget(el: EventTarget | null) {
    if (!(el instanceof HTMLElement)) return false
    if (el.isContentEditable) return true
    const tag = el.tagName
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true
    return false
}
export function AppNav() {
    const [q, setQ] = useAtom(searchAtom)
    const navigate = useNavigate();
    const { location } = useRouterState()
    const inputRef = useRef<HTMLInputElement>(null)

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        navigate({ to: "/search", search: {q} })
    }

    const clearSearch = () => {
        setQ("") 
        navigate({ to: "/search", search: { q: "" } })
        inputRef.current?.focus()
    }

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== "Backspace") return
            if (isEditableTarget(e.target)) return // normales Löschen zulassen
            if (!q) return
            e.preventDefault() // verhindert „Zurück“-Navigation des Browsers
            const next = q.slice(0, -1)
            setQ(next)
            if (location.pathname === "/search") {
                navigate({ to: "/search", search: { q: next } })
            }
            // optional: Suchfeld fokussieren, damit Nutzer weiter tippen kann
            inputRef.current?.focus()
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [q, location.pathname, navigate, setQ])



    return (
        <header className="sticky top-0 z-30 border-b border-white/10 bg-black/30 backdrop-blur">
            <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                    <div className="hidden md:block">
                        <SidebarTrigger />
                    </div>

                    <Sheet>
                        <SheetTrigger asChild className="md:hidden">
                            <Button variant="ghost" size="icon" aria-label="Menü">
                                <AiOutlineMenu className="size-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-72 p-0">
                            <AppSidebar mode="sheet" />
                        </SheetContent>
                    </Sheet>

                  
                    <Link to="/" className="flex items-center gap-2">
                        <img src="/beeblog-icon.svg" alt={BRAND.name} className="h-10 md:h-10" />
                        <BrandWordmark />
                    </Link>

                </div>

                <div className="hidden items-center gap-2 md:flex">
                    <form onSubmit={onSubmit} className="flex items-center gap-2">
                        <div className="relative ">
                            <BiSearch className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 opacity-60" />
                            <Input
                                ref={inputRef} //Damit kann ich  inputRef.current?.focus() machen (z. B. nach Clear).
                                value={q}
                                onChange={(e) => {
                                    const next = e.target.value
                                    setQ(next)
                                    if (location.pathname === "/search") {
                                        navigate({ to: "/search", search: { q: next } })
                                    }
                                }}
                                placeholder="Suchen…"
                                className="w-80 pl-8"
                            />
                            {q && (
                                <button
                                    type="button"
                                    onClick={clearSearch}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100"
                                    aria-label="Suche löschen"
                                >
                                    <RxCross2 className="h-4 w-4" />
                                </button>
                            )}
                        </div> 
                    </form>
                    <div>
                        <Link to="/posts/new" className="inline-flex">
                            <Button className="btn-primary">Neuen Beitrag</Button>
                        </Link>
                    </div>
                    <ModeToggle />
                    <div>
                        <UserMenu />
                    </div>
                   
                </div>
            </div>
        </header>
    )
}
