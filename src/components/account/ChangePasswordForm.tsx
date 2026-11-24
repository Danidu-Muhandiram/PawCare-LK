"use client"

import { useState } from "react"
import Link from "next/link"
import { FormAlert, PasswordField, PasswordStrength, SubmitButton, demoSubmit, focusRing } from "@/components/forms/fields"
import { useZodForm } from "@/components/forms/useZodForm"
import { changePasswordInput } from "@/lib/schemas/auth"

const EMPTY = { currentPassword: "", password: "", confirmPassword: "" }

export function ChangePasswordForm() {
    const [formKey, setFormKey] = useState(0)
    const [saved, setSaved] = useState(false)

    return (
        <div>
            {saved && <div className="mb-4"><FormAlert tone="success">Password changed. <span className="text-emerald-800/80">(Demo only: nothing was changed yet.)</span></FormAlert></div>}
            {/* A new key clears the fields after a successful change */}
            <PasswordFields key={formKey} onDone={() => { setSaved(true); setFormKey(k => k + 1) }} onEdit={() => setSaved(false)} />
        </div>
    )
}

function PasswordFields({ onDone, onEdit }: { onDone: () => void; onEdit: () => void }) {
    const form = useZodForm(changePasswordInput, EMPTY)

    const onSubmit = form.handleSubmit(async () => {
        // TODO: call Better Auth change-password
        await demoSubmit()
        onDone()
    })

    return (
        <form onSubmit={onSubmit} onInput={onEdit} noValidate className="space-y-4">
            <PasswordField
                label="Current password"
                autoComplete="current-password"
                required
                labelAction={<Link href="/forgot-password" className={`rounded text-sm font-semibold text-[#B93800] hover:underline ${focusRing}`}>Forgot it?</Link>}
                {...form.field("currentPassword")}
            />
            <div className="grid gap-4 sm:grid-cols-2">
                <PasswordField label="New password" autoComplete="new-password" required hint={<PasswordStrength password={form.values.password} />} {...form.field("password")} />
                <PasswordField label="Confirm new password" autoComplete="new-password" required {...form.field("confirmPassword")} />
            </div>
            <div className="sm:w-56"><SubmitButton pending={form.pending} pendingText="Updating...">Update password</SubmitButton></div>
        </form>
    )
}
