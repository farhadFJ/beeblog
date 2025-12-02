// src/features/posts/components/PostsFilters.tsx
import { useAtom } from "jotai"
import { postsFilterAtom, DEFAULT_POSTS_FILTER } from "@/state/atoms"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function PostsFilters() {
    const [filter, setFilter] = useAtom(postsFilterAtom)

    return (
        <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
                <Checkbox
                    checked={filter.onlyPublished}
                    onCheckedChange={(v) =>
                        setFilter({ ...filter, onlyPublished: Boolean(v) })
                    }
                />
                Nur ver&ouml;ffentlichte

            </label>

            <div className="flex items-center gap-2">
                <span className="text-sm">Tag:</span>
                <Input
                    value={filter.tag}
                    onChange={(e) => setFilter({ ...filter, tag: e.target.value })}
                    placeholder="z.B. react"
                    className="w-40"
                />
                <Button
                    variant="outline"
                    onClick={() => setFilter(DEFAULT_POSTS_FILTER)}
                >
                    Reset
                </Button>
            </div>
        </div>
    )
}
