import "server-only"
import { NextResponse } from "next/server"
import { z, ZodError } from "zod"

// Every API error is sent back in this shape:
// { error: { code: "VALIDATION_ERROR", message: "...", fields?: { email: "Invalid email" } } }
export type ApiErrorBody = {
    error: { code: string; message: string; fields?: Record<string, string> }
}

// Throw this from a route when you want a specific status and message
export class ApiError extends Error {
    constructor(
        public status: number,
        public code: string,
        message: string,
        public fields?: Record<string, string>,
    ) {
        super(message)
    }
}

export const badRequest = (message: string, fields?: Record<string, string>) =>
    new ApiError(400, "BAD_REQUEST", message, fields)
export const unauthorized = (message = "Please log in") => new ApiError(401, "UNAUTHORIZED", message)
export const forbidden = (message = "You don't have permission to do this") => new ApiError(403, "FORBIDDEN", message)
export const notFound = (message = "Not found") => new ApiError(404, "NOT_FOUND", message)

// Turns zod issues into { fieldName: "first error for that field" }
export function zodFieldErrors(error: ZodError): Record<string, string> {
    const fields: Record<string, string> = {}
    for (const issue of error.issues) {
        const key = issue.path.join(".") || "_form"
        fields[key] ??= issue.message
    }
    return fields
}

function errorResponse(status: number, code: string, message: string, fields?: Record<string, string>) {
    const body: ApiErrorBody = { error: { code, message, ...(fields && { fields }) } }
    return NextResponse.json(body, { status })
}

export function handleApiError(err: unknown) {
    if (err instanceof ApiError) {
        return errorResponse(err.status, err.code, err.message, err.fields)
    }
    if (err instanceof ZodError) {
        return errorResponse(400, "VALIDATION_ERROR", "Some fields are invalid", zodFieldErrors(err))
    }
    // Mongo duplicate key, e.g. same email or slug twice
    if (typeof err === "object" && err !== null && "code" in err && err.code === 11000) {
        return errorResponse(409, "CONFLICT", "This record already exists")
    }

    // Unknown error: log the details on the server, send a generic message to the client
    console.error("[api] unexpected error:", err)
    return errorResponse(500, "INTERNAL_ERROR", "Something went wrong. Please try again.")
}

type RouteHandler<Ctx> = (req: Request, ctx: Ctx) => Promise<Response>

// Wrap route handlers with this so any thrown error becomes a proper JSON response.
// export const POST = withErrorHandling(async req => { ... })
export function withErrorHandling<Ctx = unknown>(handler: RouteHandler<Ctx>): RouteHandler<Ctx> {
    return async (req, ctx) => {
        try {
            return await handler(req, ctx)
        } catch (err) {
            return handleApiError(err)
        }
    }
}

// Reads the JSON body and checks it against a schema. Throws a 400 if it doesn't match.
export async function parseBody<T extends z.ZodType>(req: Request, schema: T): Promise<z.infer<T>> {
    let data: unknown
    try {
        data = await req.json()
    } catch {
        throw badRequest("Request body must be valid JSON")
    }
    return schema.parse(data)
}

// Same check for query string params, e.g. /api/products?category=Cat%20Food
export function parseQuery<T extends z.ZodType>(req: Request, schema: T): z.infer<T> {
    const params = Object.fromEntries(new URL(req.url).searchParams)
    return schema.parse(params)
}

// For server actions, where we return the result instead of throwing.
export type ActionResult<T> =
    | { ok: true; data: T }
    | { ok: false; message: string; fields?: Record<string, string> }

export function validateInput<T extends z.ZodType>(
    schema: T,
    input: unknown,
): { ok: true; data: z.infer<T> } | { ok: false; message: string; fields: Record<string, string> } {
    const result = schema.safeParse(input)
    if (result.success) return { ok: true, data: result.data }
    return { ok: false, message: "Some fields are invalid", fields: zodFieldErrors(result.error) }
}
