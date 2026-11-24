"use client"

import { useState } from "react"
import { registerInput } from "@/lib/schemas/auth"
import { FormAlert, PasswordField, PasswordStrength, SubmitButton, TextField, demoSubmit } from "@/components/forms/fields"
import { useZodForm } from "@/components/forms/useZodForm"

export function RegisterForm({ next }: { next: string }) {
    const form = useZodForm(registerInput, { name: "", email: "", phone: "", password: "" })
    const [done, setDone] = useState(false)

    const onSubmit = form.handleSubmit(async () => {
        setDone(false)
        // TODO: call Better Auth sign-up, then router.push(next)
        await demoSubmit()
        setDone(true)
    })

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
            {done && (
                <FormAlert tone="info">
                    <strong>Demo only:</strong> accounts aren&apos;t connected yet, so nothing was saved. Once they are, you&apos;ll go to <code className="rounded bg-white px-1">{next}</code> after signing up.
                </FormAlert>
            )}
            <TextField label="Full name" autoComplete="name" placeholder="Your name" required {...form.field("name")} />
            <TextField label="Email address" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" required {...form.field("email")} />
            <TextField
                label="Phone number"
                optional
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="077 123 4567"
                hint="For delivery updates about your orders."
                {...form.field("phone")}
            />
            <PasswordField
                label="Password"
                autoComplete="new-password"
                required
                hint={<PasswordStrength password={form.values.password} />}
                {...form.field("password")}
            />
            <SubmitButton pending={form.pending} pendingText="Creating account...">Create account</SubmitButton>
            <p className="text-xs leading-relaxed text-slate-500">By creating an account you agree to how we use your details to handle your orders and inquiries.</p>
        </form>
    )
}
