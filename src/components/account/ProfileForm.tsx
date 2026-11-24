"use client"

import { useState } from "react"
import { FormAlert, SubmitButton, TextField, demoSubmit } from "@/components/forms/fields"
import { useZodForm } from "@/components/forms/useZodForm"
import { profileInput } from "@/lib/schemas/account"
import type { AccountUser } from "@/lib/account"

export function ProfileForm({ user }: { user: AccountUser }) {
    const form = useZodForm(profileInput, { name: user.name, phone: user.phone ?? "" })
    const [saved, setSaved] = useState(false)

    const onSubmit = form.handleSubmit(async () => {
        setSaved(false)
        // TODO: save through the profile API
        await demoSubmit()
        setSaved(true)
    })

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
            {saved && <FormAlert tone="success">Profile saved. <span className="text-emerald-800/80">(Demo only: nothing was stored yet.)</span></FormAlert>}
            <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Full name" autoComplete="name" required {...form.field("name")} onInput={() => setSaved(false)} />
                <TextField label="Phone number" optional type="tel" inputMode="tel" autoComplete="tel" placeholder="077 123 4567" hint="For delivery updates about your orders." {...form.field("phone")} onInput={() => setSaved(false)} />
            </div>
            <TextField
                label="Email address"
                type="email"
                value={user.email}
                readOnly
                aria-readonly="true"
                hint="Your email is used to log in, so it can't be changed here. Contact us if you need to update it."
                className="[&_input]:cursor-not-allowed [&_input]:bg-slate-100 [&_input]:text-slate-500"
            />
            <div className="sm:w-48"><SubmitButton pending={form.pending} pendingText="Saving...">Save changes</SubmitButton></div>
        </form>
    )
}
