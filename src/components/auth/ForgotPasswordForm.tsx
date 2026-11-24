"use client"

import { useState } from "react"
import { MailCheck } from "lucide-react"
import { forgotPasswordInput } from "@/lib/schemas/auth"
import { SubmitButton, TextField, demoSubmit, focusRing } from "@/components/forms/fields"
import { useZodForm } from "@/components/forms/useZodForm"

export function ForgotPasswordForm() {
    const form = useZodForm(forgotPasswordInput, { email: "" })
    const [sentTo, setSentTo] = useState("")

    const onSubmit = form.handleSubmit(async data => {
        // TODO: call Better Auth forgot-password
        await demoSubmit()
        setSentTo(data.email)
    })

    if (sentTo) {
        return (
            <div role="status" className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#B93800]"><MailCheck aria-hidden="true" className="h-6 w-6" /></span>
                <h2 className="mt-4 text-lg font-bold text-secondary">Check your email</h2>
                {/* Same message whether or not the account exists, so nobody can check which emails are registered */}
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    If an account exists for <strong className="break-all text-secondary">{sentTo}</strong>, we&apos;ve sent a link to reset your password. The link expires in 1 hour.
                </p>
                <p className="mt-3 rounded-xl bg-orange-50 p-3 text-xs text-slate-600"><strong>Demo only:</strong> no email was sent. Emails start working once accounts are connected.</p>
                <button type="button" onClick={() => setSentTo("")} className={`mt-4 inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-[#B93800] hover:underline ${focusRing}`}>
                    Didn&apos;t get it? Try again
                </button>
            </div>
        )
    }

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
            <TextField label="Email address" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" required {...form.field("email")} />
            <SubmitButton pending={form.pending} pendingText="Sending link...">Send reset link</SubmitButton>
        </form>
    )
}
