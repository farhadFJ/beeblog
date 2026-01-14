
import axios from "axios"

//declare global {
//    interface Window {
//        __ENV__?: { API_BASE_URL?: string }
//    }
//}

//const runtimeBase = window.__ENV__?.API_BASE_URL
//const baseURL = runtimeBase ?? import.meta.env.VITE_API_BASE_URL ?? "/api"

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api",
    headers: { "Content-Type": "application/json" },
})