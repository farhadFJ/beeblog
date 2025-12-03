/// <reference types="vitest" />
/// <reference types="vite/client" />

import { defineConfig, loadEnv } from "vite"
import react from "@vitejs/plugin-react"
import { tanstackRouter } from "@tanstack/router-plugin/vite"
import tailwindcss from "@tailwindcss/vite"
import { fileURLToPath, URL } from "node:url"


export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), "")
    const API_TARGET = env.VITE_DEV_API_PROXY_TARGET ?? "http://localhost:3000"

    return {
        plugins: [
            tanstackRouter({ target: "react", autoCodeSplitting: true }),
            react(),
            tailwindcss(),
        ],
        resolve: {
            alias: {
                "@": fileURLToPath(new URL("./src", import.meta.url)),
            },
        },
        server: {
            proxy: {
                "/api": {
                    target: API_TARGET,
                    changeOrigin: true,
                    secure: false,
                },
            },
        },
        preview: {
            proxy: {
                "/api": {
                    target: API_TARGET,
                    changeOrigin: true,
                    secure: false,
                },
            },
        },
        define: {
            __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
        },
        test: {
            environment: "happy-dom",          //  statt "jsdom"
            setupFiles: ["src/test/setup.ts"],
            css: true,
            globals: true,
            mockReset: true,
            coverage: {
                provider: "v8",
                reportsDirectory: "coverage",
                reporter: ["text", "html", "lcov"],
                all: true,
                include: ["src/**/*.{ts,tsx}"],
                exclude: [
                    "src/**/*.d.ts",
                    "src/**/routeTree.gen.*",
                    "src/mocks/**",
                    "src/test/**",
                    "src/**/__tests__/**",
                    "src/**/*.stories.*",
                    "src/routes/hooks/use-mobile.ts",
                ],
                thresholds: {
                    lines: 70,
                    branches: 60,
                    functions: 70,
                    statements: 70,
                },
            },
        },
    }
})
