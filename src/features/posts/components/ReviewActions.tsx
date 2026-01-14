import { useState } from "react"
import { useUpdatePost } from "../hooks"
import { toast } from "sonner"
import { Button } from "../../../components/ui/button"

type Props = { id: string }

export function ReviewActions({ id }: Props) {
    const { mutateAsync } = useUpdatePost()
    const [note, setNote] = useState("")

    const onApprove = async () => {
        await mutateAsync({
            id,
            patch: { status: "published", published: true, reviewNote: "" }
        })
        toast.success("Beitrag veröffentlicht.")
    }

    const onReject = async () => {
        await mutateAsync({
            id,
            patch: { status: "draft", published: false, reviewNote: note }
        })
        toast.info("Beitrag zurück an Autor gesendet.")
        setNote("")
    }
    return (
        <div className="flex item-center gap-2">
            <input
                data-testid="review-note-input"
                type="text"
                placeholder="Ablehnungsgrund (optional)..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="h-9 w-64 rounded-md border border-input bg-transparent px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            />
            <Button data-testid="reject-btn" variant="outline" className="hover:text-primary" onClick={onReject}>Zurück an Autor</Button>
            <Button data-testid="approve-btn" className="btn-primary" onClick={onApprove}>Freigeben</Button>
        </div>
    )
}