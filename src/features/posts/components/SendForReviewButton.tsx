import { toast } from "sonner";
import { useUpdatePost } from "../hooks";
import { Button } from "../../../components/ui/button";


type Props = { id: string; status: "draft" | "review" | "published"; className?: string }
export function SendForReviewButton({ id, status, className }: Props) {
    const { mutate, isPending } = useUpdatePost()
    const disabled = status !== "draft" || isPending

    const onClick = () => {
        mutate(
            { id, patch: { status: "review" } },
            {
                onSuccess: () => toast.success("Beitrag wurde zur Prüfung gesendet."),
                onError: () => toast.error("Fehler beim Senden des Beitrags zur Prüfung."),
            },
        )
    }

    return (
        <Button
            size="sm"
            onClick={onClick}
            disabled={disabled}
            className={className}
        >
            Zur Prüfung senden
        </Button>
    )
}