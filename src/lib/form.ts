import type { z } from "zod"

export type FieldErrors = Record<string, string>

// { email: "Enter a valid email address", ... } with the first error for each field
export function toFieldErrors(error: z.ZodError): FieldErrors {
    const errors: FieldErrors = {}
    for (const issue of error.issues) {
        const key = issue.path.join(".") || "_form"
        errors[key] ??= issue.message
    }
    return errors
}

// Only allow redirects to pages on this site, so ?next=https://evil.com does nothing
export function safeNextPath(next: string | string[] | undefined, fallback = "/account") {
    const value = Array.isArray(next) ? next[0] : next
    if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback
    return value
}
