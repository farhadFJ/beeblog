// src/routes/posts/$id.edit.tsx
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

import { postFormSchema, type PostFormInput } from "@/features/posts/schema"
import { usePost, useReplacePost, useDeletePost } from "@/features/posts/hooks"

export const Route = createFileRoute("/posts/$id/edit")({
    component: PostEditPage,
})

export default function PostEditPage() {
    const { id } = Route.useParams()
    const nav = useNavigate()

    // ✅ Einzelnen Post laden (nicht usePosts)
    const { data, isLoading, error } = usePost(id)
    const put = useReplacePost()
    const del = useDeletePost()

    const form = useForm<PostFormInput>({
        resolver: zodResolver(postFormSchema),
        defaultValues: {
            title: "",
            slug: "",
            content: "",
            tags: "",
            published: false,
        },
        mode: "onChange",
    })

    // Sobald Daten da sind, Formular damit befüllen
    React.useEffect(() => {
        if (data) {
            form.reset({
                title: data.title,
                slug: data.slug,
                content: data.content,
                tags: (data.tags ?? []).join(", "),
                published: data.published,
            })
        }
    }, [data, form])

    if (isLoading) return <div>Loading…</div>
    if (error || !data) return <div className="text-red-400">Fehler beim Laden</div>

    const onSubmit = (values: PostFormInput) => {
        const tags = values.tags
            ? values.tags.split(",").map((t) => t.trim()).filter(Boolean)
            : []

        put.mutate(
            {
                id,
                payload: {
                    title: values.title,
                    slug: values.slug,
                    content: values.content,
                    tags,
                    published: values.published,
                },
            },
            {
                onSuccess: () => {
                    toast.success("Beitrag aktualisiert")
                    nav({ to: "/posts" })
                },
                onError: () => toast.error("Aktualisierung fehlgeschlagen"),
            }
        )
    }

    const onDelete = () => {
        if (!window.confirm("Diesen Beitrag wirklich löschen?")) return
        del.mutate(id, {
            onSuccess: () => {
                toast.success("Beitrag gelöscht")
                nav({ to: "/posts" })
            },
            onError: () => toast.error("Löschen fehlgeschlagen"),
        })
    }

    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold">Beitrag bearbeiten</h2>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                        name="title"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Titel</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        name="slug"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Slug</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        name="content"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Inhalt</FormLabel>
                                <FormControl><Textarea rows={10} {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        name="tags"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Tags (kommagetrennt)</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        name="published"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className="flex items-center gap-3">
                                <FormControl>
                                    <Checkbox
                                        checked={field.value}
                                        onCheckedChange={(v) => field.onChange(Boolean(v))}
                                    />
                                </FormControl>
                                <FormLabel className="!mt-0">Veröffentlichen</FormLabel>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="flex gap-2">
                        <Button type="submit" className="btn-primary" disabled={put.isPending}>
                            Speichern
                        </Button>
                        <Button type="button" variant="outline" onClick={() => nav({ to: "/posts" })}>
                            Abbrechen
                        </Button>
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={onDelete}
                            disabled={del.isPending}
                        >
                            Löschen
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}
