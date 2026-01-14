import { cn } from "../../../lib/utils";
import * as React from "react"

type Props = React.HTMLAttributes<HTMLDivElement> & {
    note?: string
    compact?: boolean
}
export function PostReviewNote({
    note,
        className,
    compact = false,
    ...rest 
        }:Props) {
    if (!note) return null
    return (
        <div
            className={cn(
                " w-full rounded-md border  bg-amber-500/10 px-3 py-[6px] text-sm text-amber-200",
                className
            )}
            {...rest}  
            role="note"
            aria-label="Review-Hinweis"
          
        >
            <div className="flex items-start gap-2">

                <div className={cn(compact && "line-clamp-2")}>{note}</div>
            </div>
        </div>
    )
}
