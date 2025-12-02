import { ReactNode } from "react"
import { render } from "@testing-library/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query" 
import { Provider as JotaiProvider, createStore } from "jotai"

export function renderWithProviders(
    ui: ReactNode,
    opts: { store?: ReturnType<typeof createStore> } = {}
) {
    const queryClient = new QueryClient()
    const store = opts.store ?? createStore()
    return {
       ... render(

        <QueryClientProvider client = { queryClient } >
                <JotaiProvider store={store}>
                    {ui}
                </JotaiProvider>
        </QueryClientProvider>

    ),
    store,
    }
}