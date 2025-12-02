import { createFileRoute } from "@tanstack/react-router"
import { useAtomValue } from "jotai"
import { userNameAtom } from "@/state/atoms" 


export const Route = createFileRoute("/")({
    component: HomePage,
    
})

function HomePage() {
    const userName = useAtomValue(userNameAtom)
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Willkommen{userName ? `, ${userName}` : ""}!</h2>
            <p className="text-muted-foreground">
                Dies ist das Dashboard der Anwendung. Verwenden Sie die Navigation, um zu verschiedenen Abschnitten zu gelangen.
            </p>
        </div>
    )
}
