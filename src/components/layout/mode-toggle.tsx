
import { PiMoonStars } from 'react-icons/pi';
import { AiFillSun } from 'react-icons/ai';
import { LuSunMoon } from 'react-icons/lu';
import { FaMoon } from 'react-icons/fa';
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "@/theme/theme-provider"

export function ModeToggle() {
    const { setTheme } = useTheme()

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="icon"
                    className="group border-border hover:bg-accent/20 focus-visible:ring-2 ring-brand"
                    aria-label="Toggle theme"
                >
                    <LuSunMoon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                </Button>

            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                    Light
                    <span className="ml-10" />
                    <AiFillSun />
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                    Dark
                    <span className="ml-10" />
                    <FaMoon/>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                    System
                    <span className="ml-6" />
                    <LuSunMoon />
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}