"use client"

import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { AlertTriangle, Loader2, X } from "lucide-react"
import { focusRing } from "@/components/forms/styles"

// Modal built on the native <dialog>, which handles focus trapping, Esc to close and the backdrop
export function Dialog({ open, onClose, title, description, children, size = "md" }: {
    open: boolean
    onClose: () => void
    title: string
    description?: string
    children: ReactNode
    size?: "sm" | "md"
}) {
    const ref = useRef<HTMLDialogElement>(null)
    const titleId = useId()
    const descId = useId()

    useEffect(() => {
        const dialog = ref.current
        if (!dialog) return
        if (open && !dialog.open) dialog.showModal()
        if (!open && dialog.open) dialog.close()
    }, [open])

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            // Clicking the dark backdrop closes it
            onClick={event => { if (event.target === event.currentTarget) onClose() }}
            aria-labelledby={titleId}
            aria-describedby={description ? descId : undefined}
            className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-0 text-secondary shadow-[0_24px_64px_-16px_rgba(15,23,42,0.35)] backdrop:bg-slate-950/45 backdrop:backdrop-blur-[2px] ${size === "sm" ? "max-w-md" : "max-w-xl"}`}
        >
            {open && (
                <div className="p-5 sm:p-6">
                    <div className="mb-5 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <h2 id={titleId} className="text-xl font-bold tracking-tight">{title}</h2>
                            {description && <p id={descId} className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>}
                        </div>
                        <button type="button" onClick={onClose} aria-label="Close" className={`-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-secondary ${focusRing}`}>
                            <X aria-hidden="true" className="h-5 w-5" />
                        </button>
                    </div>
                    {children}
                </div>
            )}
        </dialog>
    )
}

export function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel, pendingLabel, danger }: {
    open: boolean
    onClose: () => void
    onConfirm: () => Promise<void> | void
    title: string
    message: ReactNode
    confirmLabel: string
    pendingLabel?: string
    danger?: boolean
}) {
    const [pending, setPending] = useState(false)

    const confirm = async () => {
        setPending(true)
        try {
            await onConfirm()
        } finally {
            setPending(false)
        }
    }

    return (
        <Dialog open={open} onClose={() => { if (!pending) onClose() }} title={title} size="sm">
            <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-600">
                {danger && <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />}
                <div>{message}</div>
            </div>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button type="button" onClick={onClose} disabled={pending} className={`min-h-11 rounded-xl border border-slate-200 px-4 text-sm font-bold text-secondary hover:bg-slate-50 disabled:opacity-50 ${focusRing}`}>
                    Keep it
                </button>
                <button type="button" onClick={confirm} disabled={pending} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-white disabled:opacity-70 ${danger ? "bg-red-600 hover:bg-red-700" : "bg-primary hover:bg-secondary"} ${focusRing}`}>
                    {pending && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
                    {pending ? pendingLabel ?? "Working..." : confirmLabel}
                </button>
            </div>
        </Dialog>
    )
}
