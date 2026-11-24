import "server-only"
import { cache } from "react"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import type { AccountUser, Order, SavedAddress } from "@/lib/account"
import { MOCK_ADDRESSES, MOCK_ORDERS, MOCK_USER } from "@/mocks/account"

// Data for the "My account" pages.
// For now these return sample data in development and nothing in production,
// so no fake data can ever show on the live site.
// TODO: replace with the logged-in user's session (Better Auth) and real DB queries.
const USE_MOCKS = process.env.NODE_ENV !== "production"

// Dev-only "logged in" flag, set by the demo Log in button (src/server/actions/demo-session.ts)
export const DEMO_SESSION_COOKIE = "demo_session"

export const getCurrentUser = cache(async (): Promise<AccountUser | null> => {
    if (!USE_MOCKS) return null
    const signedIn = (await cookies()).get(DEMO_SESSION_COOKIE)?.value === "signed-in"
    return signedIn ? MOCK_USER : null
})

// Use in account pages: sends logged-out visitors to login and back here afterwards
export async function requireUser(currentPath: string) {
    const user = await getCurrentUser()
    if (!user) redirect(`/login?next=${encodeURIComponent(currentPath)}`)
    return user
}

export async function getMyAddresses(): Promise<SavedAddress[]> {
    return USE_MOCKS ? MOCK_ADDRESSES : []
}

export async function getMyOrders(): Promise<Order[]> {
    const orders = USE_MOCKS ? MOCK_ORDERS : []
    return [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function getMyOrder(orderNumber: string): Promise<Order | null> {
    const orders = await getMyOrders()
    return orders.find(order => order.orderNumber === orderNumber.toUpperCase()) ?? null
}
