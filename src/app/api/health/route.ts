import { NextResponse } from "next/server"
import mongoose from "mongoose"
import { connectDB } from "@/server/db"

// Always run on request, never cache
export const dynamic = "force-dynamic"

// GET /api/health -> 200 when the app and DB are fine, 503 when the DB is down.
// Useful for uptime monitors and for checking a deploy.
export async function GET() {
    const startedAt = Date.now()
    const headers = { "Cache-Control": "no-store" }

    try {
        const conn = await connectDB()
        await conn.connection.db?.admin().ping()

        return NextResponse.json(
            { status: "ok", db: "connected", dbLatencyMs: Date.now() - startedAt, timestamp: new Date().toISOString() },
            { headers },
        )
    } catch (err) {
        console.error("[health] db check failed:", err instanceof Error ? err.message : err)
        return NextResponse.json(
            {
                status: "error",
                db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
                timestamp: new Date().toISOString(),
            },
            { status: 503, headers },
        )
    }
}
