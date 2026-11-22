import "server-only"
import { z } from "zod"

// Server-only env vars. Add new ones here so a missing value fails early
// with a clear message instead of breaking somewhere random later.
const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    MONGODB_URI: z
        .string({ error: "MONGODB_URI is missing" })
        .regex(/^mongodb(\+srv)?:\/\//, "MONGODB_URI must start with mongodb:// or mongodb+srv://"),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
    const problems = parsed.error.issues.map(issue => `  - ${issue.path.join(".")}: ${issue.message}`).join("\n")
    throw new Error(`Invalid environment variables (check .env.local, see .env.example):\n${problems}`)
}

export const env = parsed.data
