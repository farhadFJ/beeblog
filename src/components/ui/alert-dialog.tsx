// src/components/ui/alert-dialog.tsx
import * as React from "react"
import { createPortal } from "react-dom"

type Ctx = { open: boolean; setOpen: (v: boolean) => void }
const AlertCtx = React.createContext<Ctx | null>(null)

export function AlertDialog({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = React.useState(false)
    return <AlertCtx.Provider value={{ open, setOpen }}>{children}</AlertCtx.Provider>
}

export function AlertDialogTrigger({
    asChild,
    children,
}: {
    asChild?: boolean
    children: React.ReactElement // <- eng typisiert
}) {
    const ctx = React.useContext(AlertCtx)!
    // genau ein Kind erzwingen und typisiert behandeln
    const child = React.Children.only(children) as React.ReactElement<any>

    const handleClick = (e: React.MouseEvent) => {
        // bestehendes onClick des Childs ausführen
        if (typeof child.props?.onClick === "function") {
            child.props.onClick(e)
        }
        ctx.setOpen(true)
    }

    if (asChild) {
        return React.cloneElement(child, { onClick: handleClick })
    }

    return (
        <button type="button" onClick={handleClick}>
            {child}
        </button>
    )
}

export function AlertDialogContent({ children }: { children: React.ReactNode }) {
    const ctx = React.useContext(AlertCtx)!
    if (!ctx.open) return null
    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50" onClick={() => ctx.setOpen(false)} />
            <div className="relative z-10 w-[90%] max-w-md rounded-lg border border-border bg-background p-4 shadow-lg">
                {children}
            </div>
        </div>,
        document.body,
    )
}

export function AlertDialogHeader({ children }: { children: React.ReactNode }) {
    return <div className="mb-3">{children}</div>
}

export function AlertDialogTitle({ children }: { children: React.ReactNode }) {
    return <h3 className="text-lg font-semibold">{children}</h3>
}

export function AlertDialogDescription({ children }: { children: React.ReactNode }) {
    return <p className="mt-1 text-sm text-muted-foreground">{children}</p>
}

export function AlertDialogFooter({ children }: { children: React.ReactNode }) {
    return <div className="mt-4 flex items-center justify-end gap-2">{children}</div>
}

export function AlertDialogCancel({
    children,
    onClick,
}: {
    children: React.ReactNode
    onClick?: () => void
}) {
    const ctx = React.useContext(AlertCtx)!
    return (
        <button
            type="button"
            onClick={() => {
                onClick?.()
                ctx.setOpen(false)
            }}
            className="inline-flex h-9 items-center rounded-md border px-4 text-sm hover:bg-accent"
        >
            {children}
        </button>
    )
}

export function AlertDialogAction({
    children,
    onClick,
}: {
    children: React.ReactNode
    onClick?: () => void
}) {
    const ctx = React.useContext(AlertCtx)!
    return (
        <button
            type="button"
            onClick={() => {
                onClick?.()
                ctx.setOpen(false)
            }}
            className="inline-flex h-9 items-center rounded-md bg-destructive px-4 text-sm text-destructive-foreground hover:opacity-90"
        >
            {children}
        </button>
    )
}
