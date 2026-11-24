"use client"

import { useState } from "react"
import Link from "next/link"
import { CircleCheck, LinkIcon } from "lucide-react"
import { resetPasswordInput } from "@/lib/schemas/auth"
import { PasswordField, PasswordStrength, SubmitButton, demoSubmit, focusRing } from "@/components/forms/fields"
import { useZodForm } from "@/components/forms/useZodForm"

const primaryLink = `inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-secondary ${focusRing}`

export function ResetPasswordForm({ token }: { token: string | null }) {
    const form = useZodForm(resetPasswordInput, { password: "", confirmPassword: "" })
    const [done, setDone] = useState(false)

    const onSubmit = form.handleSubmit(async () => {
        // TODO: call Better Auth reset-password with the token
        await demoSubmit()
        setDone(true)
    })

    // The link in the email always has ?token=..., so no token means a broken or old link
    if (!token) {
        return (
            <div className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-700"><LinkIcon aria-hidden="true" className="h-6 w-6" /></span>
                <h2 className="mt-4 text-lg font-bold text-secondary">This link isn&apos;t valid</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">The reset link is missing or has expired. Request a new one and use it within 1 hour.</p>
                <Link href="/forgot-password" className={`${primaryLink} mt-5`}>Request a new link</Link>
            </div>
        )
    }

    if (done) {
        return (
            <div role="status" className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><CircleCheck aria-hidden="true" className="h-6 w-6" /></span>
                <h2 className="mt-4 text-lg font-bold text-secondary">Password updated</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">You can now log in with your new password.</p>
                <p className="mt-3 rounded-xl bg-orange-50 p-3 text-xs text-slate-600"><strong>Demo only:</strong> nothing was changed yet.</p>
                <Link href="/login" className={`${primaryLink} mt-5`}>Go to login</Link>
            </div>
        )
    }

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
            <PasswordField
                label="New password"
                autoComplete="new-password"
                required
                hint={<PasswordStrength password={form.values.password} />}
                {...form.field("password")}
            />
            <PasswordField label="Confirm new password" autoComplete="new-password" required {...form.field("confirmPassword")} />
            <SubmitButton pending={form.pending} pendingText="Saving...">Save new password</SubmitButton>
        </form>
    )
}
