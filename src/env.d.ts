/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_BASE_URL: string
    readonly VITE_USE_MSW?: "true" | "false"
    readonly VITE_DEV_API_PROXY_TARGET?: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
