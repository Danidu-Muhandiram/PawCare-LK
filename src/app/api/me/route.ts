import { NextResponse } from "next/server"
import { getCurrentUser } from "@/server/queries/account"

export const dynamic = "force-dynamic"

// GET /api/me -> { user } or { user: null }. Used by the header account menu.
export async function GET() {
    const user = await getCurrentUser()
    return NextResponse.json(
        { user: user ? { name: user.name, email: user.email } : null },
        { headers: { "Cache-Control": "no-store" } },
    )
}
