"use server"

import { cookies } from "next/headers"
import { DEMO_SESSION_COOKIE } from "@/server/queries/account"

// Fake sign in / sign out for trying the account and checkout pages in development.
// Does nothing in production. TODO: delete when Better Auth is added.

export async function demoSignIn() {
    if (process.env.NODE_ENV === "production") return
    ;(await cookies()).set(DEMO_SESSION_COOKIE, "signed-in", { httpOnly: true, sameSite: "lax", path: "/" })
}

export async function demoSignOut() {
    if (process.env.NODE_ENV === "production") return
    ;(await cookies()).delete(DEMO_SESSION_COOKIE)
}
