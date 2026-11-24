"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { loginInput } from "@/lib/schemas/auth"
import { FormAlert, PasswordField, SubmitButton, TextField, demoSubmit, focusRing } from "@/components/forms/fields"
import { useZodForm } from "@/components/forms/useZodForm"
import { demoSignIn } from "@/server/actions/demo-session"

const IS_DEV = process.env.NODE_ENV !== "production"

export function LoginForm({ next }: { next: string }) {
    const router = useRouter()
    const form = useZodForm(loginInput, { email: "", password: "" })
    const [notice, setNotice] = useState("")

    const onSubmit = form.handleSubmit(async () => {
        setNotice("")
        // TODO: call Better Auth sign-in instead of the demo session
        await demoSubmit()
        if (IS_DEV) {
            await demoSignIn()
            router.push(next)
            router.refresh()
            return
        }
        setNotice(next)
    })

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
            {IS_DEV && <FormAlert tone="info"><strong>Demo:</strong> any email and password will log you in as a sample customer.</FormAlert>}
            {notice && (
                <FormAlert tone="info">
                    Login isn&apos;t available yet. Please check back soon.
                </FormAlert>
            )}
            <TextField label="Email address" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" required {...form.field("email")} />
            <PasswordField
                label="Password"
                autoComplete="current-password"
                required
                labelAction={<Link href="/forgot-password" className={`rounded text-sm font-semibold text-[#B93800] hover:underline ${focusRing}`}>Forgot password?</Link>}
                {...form.field("password")}
            />
            <SubmitButton pending={form.pending} pendingText="Logging in...">Log in</SubmitButton>
        </form>
    )
}
