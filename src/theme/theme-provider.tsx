// src/theme/theme-provider.tsx
import * as React from "react"

type Theme = "light" | "dark" | "system"

type ThemeContextValue = {
    theme: Theme
    setTheme: (theme: Theme) => void
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

function applyTheme(theme: Theme) {
    const root = document.documentElement

    const apply = (dark: boolean) => {
        
        root.classList.toggle("dark", dark)
     
        root.setAttribute("data-theme", dark ? "bee-dark" : "bee-light")
        
        root.style.colorScheme = dark ? "dark" : "light"
    }

    if (theme === "system") {
        const mq = window.matchMedia("(prefers-color-scheme: dark)")
        apply(mq.matches)
    } else {
        apply(theme === "dark")
    }
}

export function ThemeProvider({
    children,
    defaultTheme = "system",
    storageKey = "vite-ui-theme",
}: {
    children: React.ReactNode
    defaultTheme?: Theme
    storageKey?: string
}) {
    const [theme, _setTheme] = React.useState<Theme>(() => {
        const stored = localStorage.getItem(storageKey) as Theme | null
        if (stored === "light" || stored === "dark" || stored === "system") return stored
        return defaultTheme
    })

    React.useEffect(() => {
        applyTheme(theme)
        localStorage.setItem(storageKey, theme)

        if (theme !== "system") return
        const mq = window.matchMedia("(prefers-color-scheme: dark)")
        const handler = () => applyTheme("system")
        mq.addEventListener?.("change", handler)
        return () => mq.removeEventListener?.("change", handler)
    }, [theme, storageKey])

    const setTheme = (t: Theme) => _setTheme(t)

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const ctx = React.useContext(ThemeContext)
    if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
    return ctx
}
