// src/features/posts/PostCreateForm.tsx
import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"

import {
    postFormSchema,
    type PostFormInput,
} from "./schema"

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { useCreatePost } from "./hooks"

export function PostCreateForm() {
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

   const createMutation = useCreatePost()

    const onSubmit = (values: PostFormInput) => {
  const tagsArray = values.tags?.split(",").map(t => t.trim()).filter(Boolean) ?? []
        createMutation.mutate(
            { title: values.title, slug: values.slug, content: values.content, tags: tagsArray, published: values.published ?? false },
    {
        onSuccess: (post) => {
            const key = "dev:posts"
            const prev = JSON.parse(localStorage.getItem(key) || "[]")
            localStorage.setItem(key, JSON.stringify([post, ...prev]))
        toast.success("Post gespeichert", { description: post.title })
        form.reset()
      },
      onError: () => {
        toast.error("Konnte nicht speichern")
      },
    }
  )
}

    // Slug automatisch generieren, solange slug leer ist
    // wir verwenden useEffect(), sobald der Titel geändert wird, und der Slug noch leer ist , wird der Slug für title aktualisiert
    const title = form.watch("title") //es prüft , ob sich der Titel ändert
    React.useEffect(() => {
        const current = form.getValues("slug")
        // wenn der slug noch leer ist, dann generieren wir einen neuen slug
        if (!current) {
            const slug = title
                ?.toLowerCase()
                .replace(/[^a-z0-9\s-]/g, "")
                .trim()
                .replace(/\s+/g, "-")
            form.setValue("slug", slug ?? "", { shouldValidate: true })
        }
    }, [title, form])


    const content = form.watch("content") ?? ""

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Titel</FormLabel>
                            <FormControl>
                                <Input placeholder="Beitrags Titel" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Slug</FormLabel>
                            <FormControl>
                                <Input placeholder="beitrags-slug" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => {
                        const contentId = "post-content"; 
                        return (
                            <FormItem>
                                <FormLabel htmlFor={contentId}>Inhalt</FormLabel>
                                <FormControl>
                                    <Textarea
                                        id={contentId}        
                                        rows={10}
                                        placeholder="Schreibe etwas …"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        );
                    }}
                />

                <FormField
                    control={form.control}
                    name="tags"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tags (kommagetrennt)</FormLabel>
                            <FormControl>
                                <Input placeholder="react, ui, news" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="published"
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
                    <Button type="submit" className="btn-primary">Speichern</Button>
                    <Button type="button" variant="outline" onClick={() => form.reset()}>
                        Zurücksetzen
                    </Button>
                </div>
            </form>
        </Form>
    )
}
