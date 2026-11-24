"use client"

import { useState } from "react"
import { CheckboxField, SelectField, SubmitButton, TextField, demoSubmit, focusRing } from "@/components/forms/fields"
import { useZodForm } from "@/components/forms/useZodForm"
import { addressInput, type AddressInput } from "@/lib/schemas/account"
import { SRI_LANKA_DISTRICTS } from "@/lib/schemas/common"
import type { SavedAddress } from "@/lib/account"

// The checkbox is handled outside the text fields
const addressFields = addressInput.omit({ isDefault: true })

export function AddressForm({ initial, forceDefault, onSave, onCancel }: {
    initial?: SavedAddress
    forceDefault?: boolean // the first address is always the default
    onSave: (data: AddressInput) => void
    onCancel: () => void
}) {
    const form = useZodForm(addressFields, {
        fullName: initial?.fullName ?? "",
        phone: initial?.phone ?? "",
        line1: initial?.line1 ?? "",
        line2: initial?.line2 ?? "",
        city: initial?.city ?? "",
        district: initial?.district ?? "",
        postalCode: initial?.postalCode ?? "",
    })
    const [isDefault, setIsDefault] = useState(initial?.isDefault ?? !!forceDefault)

    const onSubmit = form.handleSubmit(async data => {
        // TODO: save through the addresses API
        await demoSubmit()
        onSave({ ...data, isDefault: forceDefault || isDefault })
    })

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Receiver's name" autoComplete="name" required {...form.field("fullName")} />
                <TextField label="Phone number" type="tel" inputMode="tel" autoComplete="tel" placeholder="077 123 4567" required {...form.field("phone")} />
            </div>
            <TextField label="Address line 1" autoComplete="address-line1" placeholder="House number and street" required {...form.field("line1")} />
            <TextField label="Address line 2" optional autoComplete="address-line2" placeholder="Area, building, landmark" {...form.field("line2")} />
            <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="City or town" autoComplete="address-level2" required {...form.field("city")} />
                <SelectField label="District" placeholder="Choose a district" options={SRI_LANKA_DISTRICTS} required {...form.field("district")} />
            </div>
            <TextField label="Postal code" optional inputMode="numeric" autoComplete="postal-code" placeholder="00300" maxLength={5} className="sm:w-1/2 sm:pr-2" {...form.field("postalCode")} />
            {!forceDefault && !initial?.isDefault && (
                <CheckboxField label="Use as my default address" description="We'll pick it first at checkout." checked={isDefault} onChange={setIsDefault} />
            )}
            <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                <button type="button" onClick={onCancel} className={`min-h-12 rounded-xl border border-slate-200 px-5 text-sm font-bold text-secondary hover:bg-slate-50 ${focusRing}`}>Cancel</button>
                <div className="sm:w-48"><SubmitButton pending={form.pending} pendingText="Saving...">{initial ? "Save changes" : "Add address"}</SubmitButton></div>
            </div>
        </form>
    )
}
