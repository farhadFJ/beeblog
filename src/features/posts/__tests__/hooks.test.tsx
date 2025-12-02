import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, it, expect } from "vitest"
import { useCreatePost, usePosts } from "../hooks";
import { renderHook, waitFor } from "@testing-library/react";

// jedes mal einen neuen QueryClient erstellen . so sind die Tests isoliert . 
//also jede test hat seinen eigenen QueryClient
function makeWrapper(qc: QueryClient) {
    return function Wrapper({ children }: { children: React.ReactNode }) {
        return (
            <QueryClientProvider client={qc}>
                {children}
            </QueryClientProvider>
        );
    }
}

describe("posts hooks", () => {
    it("createPost mutates and invalidates list", async () => {
        // Neuen QueryClient erstellen mit angepassten Optionen für Tests
        const qc = new QueryClient({
            defaultOptions: {
                queries: { retry: false, refetchOnWindowFocus: false, staleTime: 0, gcTime: 0 },
                mutations: { retry: false },
            },
        })
        // Wrapper für QueryClientProvider erstellen
        // ohne diesen Wrapper würden die Hooks nicht verstehen , welche QueryClient sie verwenden sollen
        const wrapper = makeWrapper(qc);

        // Erst die Liste laden, indem wir mit rendeHook den Hook (usePost) verwenden 
        const { result: list } = renderHook(() => usePosts(), { wrapper });
        // Warten, bis die Liste erfolgreich geladen ist
        await waitFor(() => { expect(list.current.isSuccess).toBe(true) });
        // Anzahl der Posts merken , bevor wir einen neuen Post erstellen
        const initialCount = list.current.data?.length ?? 0

        // Jetzt mit hook (usecreaetePost) einen neuen Post erstellen
        const { result: create } = renderHook(() => useCreatePost(), { wrapper }); 
        // Mutate aufrufen, um einen neuen Post zu erstellen
        create.current.mutate({
            title: "Neuer Post",
            slug: "neuer-post",
            content: "Das ist der Inhalt des neuen Posts, der länger als 30 Zeichen ist.",
            tags: ["test"],
            published: true,
        });

        // Warten, bis die Liste wieder geladen ist und der neue Post enthalten ist
        await waitFor(() => {
            expect(list.current.data!.length).toBeGreaterThan(initialCount);
        });

    })
})