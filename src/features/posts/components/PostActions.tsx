// src/features/posts/components/PostActions.tsx
import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import {
    AlertDialog, AlertDialogTrigger, AlertDialogContent,
    AlertDialogHeader, AlertDialogTitle, AlertDialogDescription,
    AlertDialogFooter, AlertDialogCancel, AlertDialogAction,
} from "@/components/ui/alert-dialog"
import { useDeletePost } from "../hooks"
import { toast } from "sonner"

export function EditPostLink({ id }: { id: string }) {
    return (
        <Link to="/posts/$id/edit" params={{ id }}>
            <Button variant="outline">Bearbeiten</Button>
        </Link>
    )
}

export function DeletePostButton({ id, title }: { id: string; title: string }) {
    const del = useDeletePost()
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="destructive" disabled={del.isPending}>Löschen</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Beitrag löschen?</AlertDialogTitle>
                    <AlertDialogDescription>
                        „{title}“ wird dauerhaft entfernt. Dies kann nicht rückgängig gemacht werden.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={() =>
                            del.mutate(id, {
                                onSuccess: () => toast.success("Beitrag gelöscht"),
                                onError: () => toast.error("Löschen fehlgeschlagen"),
                            })
                        }
                    >
                        Löschen
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
