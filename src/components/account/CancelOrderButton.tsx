"use client"

import { useState } from "react"
import { XCircle } from "lucide-react"
import { FormAlert, demoSubmit, focusRing } from "@/components/forms/fields"
import { ConfirmDialog } from "@/components/ui/dialog"

export function CancelOrderButton({ orderNumber }: { orderNumber: string }) {
    const [open, setOpen] = useState(false)
    const [done, setDone] = useState(false)

    if (done) {
        return <FormAlert tone="info"><strong>Demo only:</strong> order {orderNumber} wasn&apos;t really cancelled. This will work once orders are connected.</FormAlert>
    }

    return (
        <>
            <button type="button" onClick={() => setOpen(true)} className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 text-sm font-bold text-red-700 hover:bg-red-50 ${focusRing}`}>
                <XCircle aria-hidden="true" className="h-4 w-4" />Cancel order
            </button>
            <ConfirmDialog
                open={open}
                onClose={() => setOpen(false)}
                onConfirm={async () => {
                    // TODO: call the cancel order API (it also puts the stock back)
                    await demoSubmit()
                    setOpen(false)
                    setDone(true)
                }}
                danger
                title={`Cancel order ${orderNumber}?`}
                message="We haven't started packing it yet, so you can still cancel. This can't be undone, but you can always place a new order."
                confirmLabel="Yes, cancel order"
                pendingLabel="Cancelling..."
            />
        </>
    )
}
