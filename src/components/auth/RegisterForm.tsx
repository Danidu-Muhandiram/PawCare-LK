"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { registerInput } from "@/lib/schemas/auth"
import { FormAlert, PasswordField, PasswordStrength, SubmitButton, TextField, demoSubmit } from "@/components/forms/fields"
import { useZodForm } from "@/components/forms/useZodForm"
import { demoSignIn } from "@/server/actions/demo-session"

const IS_DEV = process.env.NODE_ENV !== "production"

export function RegisterForm({ next }: { next: string }) {
    const router = useRouter()
    const form = useZodForm(registerInput, { name: "", email: "", phone: "", password: "" })
    const [done, setDone] = useState(false)

    const onSubmit = form.handleSubmit(async () => {
        setDone(false)
        // TODO: call Better Auth sign-up instead of the demo session
        await demoSubmit()
        if (IS_DEV) {
            await demoSignIn()
            router.push(next)
            router.refresh()
            return
        }
        setDone(true)
    })

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
            {IS_DEV && <FormAlert tone="info"><strong>Demo:</strong> nothing is saved. Signing up logs you in as a sample customer.</FormAlert>}
            {done && (
                <FormAlert tone="info">
                    Sign up isn&apos;t available yet. Please check back soon.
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
