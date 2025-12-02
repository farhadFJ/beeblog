import { expect, afterAll, afterEach, beforeAll } from "vitest"
import { server } from "@/mocks/server"
import "@testing-library/jest-dom"
import userEvent from "@testing-library/user-event"

beforeAll(() => server.listen({ onUnhandledRequest: "error"}))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

export const user = userEvent.setup({ delay: null})