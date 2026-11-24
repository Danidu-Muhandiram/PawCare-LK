"use client"

import { useState } from "react"
import { MapPinPlus, Pencil, Star, Trash2 } from "lucide-react"
import { FormAlert, focusRing } from "@/components/forms/fields"
import { ConfirmDialog, Dialog } from "@/components/ui/dialog"
import type { SavedAddress } from "@/lib/account"
import type { AddressInput } from "@/lib/schemas/account"
import { AddressCard } from "./AddressCard"
import { AddressForm } from "./AddressForm"

const actionClass = `inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold ${focusRing}`

// Only one address can be the default
const withDefault = (list: SavedAddress[], id: string) => list.map(a => ({ ...a, isDefault: a.id === id }))

export function AddressBook({ initialAddresses }: { initialAddresses: SavedAddress[] }) {
    // TODO: these changes only live in the browser for now. Replace with API calls.
    const [addresses, setAddresses] = useState(initialAddresses)
    const [editing, setEditing] = useState<SavedAddress | "new" | null>(null)
    const [deleting, setDeleting] = useState<SavedAddress | null>(null)
    const [message, setMessage] = useState("")

    const save = (data: AddressInput) => {
        if (editing === "new") {
            const id = `addr-${Date.now()}`
            const added = { ...data, id }
            setAddresses(list => (data.isDefault ? withDefault([...list, added], id) : [...list, added]))
            setMessage("Address added.")
        } else if (editing) {
            setAddresses(list => {
                const updated = list.map(a => (a.id === editing.id ? { ...data, id: a.id, isDefault: a.isDefault } : a))
                return data.isDefault ? withDefault(updated, editing.id) : updated
            })
            setMessage("Address updated.")
        }
        setEditing(null)
    }

    const remove = async () => {
        if (!deleting) return
        await new Promise(resolve => setTimeout(resolve, 500))
        setAddresses(list => {
            const rest = list.filter(a => a.id !== deleting.id)
            // If the default was removed, the next one becomes the default
            return deleting.isDefault && rest.length ? withDefault(rest, rest[0].id) : rest
        })
        setMessage("Address deleted.")
        setDeleting(null)
    }

    const sorted = [...addresses].sort((a, b) => Number(b.isDefault) - Number(a.isDefault))

    return (
        <div>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <p className="text-sm text-slate-600">{addresses.length} saved {addresses.length === 1 ? "address" : "addresses"}</p>
                <button type="button" onClick={() => { setMessage(""); setEditing("new") }} className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-white hover:bg-secondary ${focusRing}`}>
                    <MapPinPlus aria-hidden="true" className="h-4 w-4" />Add address
                </button>
            </div>

            <div className="mb-4 space-y-3">
                {message && <FormAlert tone="success">{message}</FormAlert>}
                <FormAlert tone="info"><strong>Demo only:</strong> changes here aren&apos;t saved yet and reset when you reload.</FormAlert>
            </div>

            {sorted.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
                    <p className="font-bold text-secondary">No saved addresses yet</p>
                    <p className="mt-1 text-sm text-slate-600">Add one now to check out faster next time.</p>
                </div>
            ) : (
                <ul className="grid gap-4 md:grid-cols-2">
                    {sorted.map(address => (
                        <li key={address.id}>
                            <AddressCard
                                address={address}
                                badge={address.isDefault && <span className="shrink-0 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-[#B93800]">Default</span>}
                                actions={
                                    <>
                                        <button type="button" onClick={() => { setMessage(""); setEditing(address) }} className={`${actionClass} text-secondary hover:bg-slate-100`}><Pencil aria-hidden="true" className="h-3.5 w-3.5" />Edit<span className="sr-only"> address for {address.line1}</span></button>
                                        {!address.isDefault && <button type="button" onClick={() => { setAddresses(list => withDefault(list, address.id)); setMessage("Default address updated.") }} className={`${actionClass} text-secondary hover:bg-slate-100`}><Star aria-hidden="true" className="h-3.5 w-3.5" />Set as default</button>}
                                        <button type="button" onClick={() => { setMessage(""); setDeleting(address) }} className={`${actionClass} ml-auto text-red-700 hover:bg-red-50`}><Trash2 aria-hidden="true" className="h-3.5 w-3.5" />Delete<span className="sr-only"> address for {address.line1}</span></button>
                                    </>
                                }
                            />
                        </li>
                    ))}
                </ul>
            )}

            <Dialog
                open={editing !== null}
                onClose={() => setEditing(null)}
                title={editing === "new" ? "Add a delivery address" : "Edit address"}
                description="We deliver anywhere in Sri Lanka."
            >
                {editing !== null && (
                    <AddressForm
                        key={editing === "new" ? "new" : editing.id}
                        initial={editing === "new" ? undefined : editing}
                        forceDefault={editing === "new" && addresses.length === 0}
                        onSave={save}
                        onCancel={() => setEditing(null)}
                    />
                )}
            </Dialog>

            <ConfirmDialog
                open={deleting !== null}
                onClose={() => setDeleting(null)}
                onConfirm={remove}
                danger
                title="Delete this address?"
                message={deleting && <>The address at <strong className="text-secondary">{deleting.line1}, {deleting.city}</strong> will be removed. Past orders keep their own copy of the address.</>}
                confirmLabel="Delete address"
                pendingLabel="Deleting..."
            />
        </div>
    )
}
