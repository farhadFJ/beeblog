import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuItem,
    DropdownMenuGroup,
    DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { FiLogOut } from 'react-icons/fi';
import { LuSettings } from 'react-icons/lu';
import { FaUser } from 'react-icons/fa';
import { Link } from "@tanstack/react-router";
import { useAtom } from "jotai"
import { currentUserAtom, userInitialsAtom } from "@/state/atoms"
import { Button } from "../ui/button";


export function UserMenu() {
    const [currentUser, setCurrentUser] = useAtom(currentUserAtom)
    const [initials] = useAtom(userInitialsAtom)

    if (!currentUser) {
    // Demo-Login (mock). Später: Keycloak-Flow hier integrieren.
        const demoLogin = () =>
            setCurrentUser({
                id: crypto.randomUUID(),
                name: "Meik",
                email: "swh@example.com",
                imageUrl: undefined,
                roles: ["author"],
            })
        return (
            <Button variant="outline" size="sm" onClick={demoLogin}>
                Anmelden
            </Button>
        )
    }

/*    const onLogout = () => setCurrentUser(null)*/

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    aria-label="Profilmenü"
                    className="
                    inline-flex items-center justify-center
                    h-9 w-9 rounded-full p-0
                    outline-none ring-0
                     hover:bg-muted
                    focus-visible:ring-2 ring-brand ml-10 "
                >
                    <Avatar className="h-11 w-11 pointer-events-none">
                        {currentUser.imageUrl ? (
                            <AvatarImage src={currentUser.imageUrl} alt={currentUser.name} />
                        ) : (
                                <AvatarFallback className="text-[11px] text-foreground">{initials }</AvatarFallback>
                        )}
                    </Avatar>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="space-y-0.5">
                    <div className="font-medium leading-none">{currentUser.name}</div>
                    <div className="text-sm text-muted-foreground">{currentUser.email}</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem asChild>
                        <a href="/settings/profile" className="flex items-center">
                            <FaUser className="mr-2 h-4 w-4" />
                            <span>Profil</span>
                        </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <a href="/settings" className="flex items-center">
                            <LuSettings className="mr-2 h-4 w-4" />
                            <span>Einstellungen</span>
                        </a>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    onClick={() => alert("TODO: Logout (Keycloak)")}
                    className="text-red-400 focus:text-red-400"
                >
                    <FiLogOut className="mr-2 h-4 w-4" />
                    <span>Abmelden</span>
                    <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                </DropdownMenuItem>
            </DropdownMenuContent>


        </DropdownMenu>
    )
}