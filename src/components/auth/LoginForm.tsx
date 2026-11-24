"use client"

import { useState } from "react"
import Link from "next/link"
import { loginInput } from "@/lib/schemas/auth"
import { FormAlert, PasswordField, SubmitButton, TextField, demoSubmit, focusRing } from "@/components/forms/fields"
import { useZodForm } from "@/components/forms/useZodForm"

export function LoginForm({ next }: { next: string }) {
    const form = useZodForm(loginInput, { email: "", password: "" })
    const [notice, setNotice] = useState("")

    const onSubmit = form.handleSubmit(async () => {
        setNotice("")
        // TODO: call Better Auth sign-in, then router.push(next)
        await demoSubmit()
        setNotice(next)
    })

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
            {notice && (
                <FormAlert tone="info">
                    <strong>Demo only:</strong> login isn&apos;t connected yet. Once accounts are live, you&apos;ll go to <code className="rounded bg-white px-1">{notice}</code> after signing in.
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
