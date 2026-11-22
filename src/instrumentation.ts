// Runs once when the Next.js server starts.
// Importing env here checks the env vars at startup instead of on the first request.
export async function register() {
    if (process.env.NEXT_RUNTIME === "nodejs") {
        await import("@/server/env")
    }
}
