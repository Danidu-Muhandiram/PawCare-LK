"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown, LayoutDashboard, LogOut, Package } from "lucide-react"
import { LogoutButton } from "@/components/account/LogoutButton"
import type { SessionUser } from "@/lib/use-current-user"

const itemClass = "flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-secondary hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"

export const initials = (name: string) => name.split(" ").filter(Boolean).slice(0, 2).map(part => part[0]!.toUpperCase()).join("")

// Name button with a small dropdown, used in the header on large screens
export function AccountMenu({ user }: { user: SessionUser }) {
    const [open, setOpen] = useState(false)
    const wrapperRef = useRef<HTMLDivElement>(null)
    const buttonRef = useRef<HTMLButtonElement>(null)

    // Close on click outside or Esc
    useEffect(() => {
        if (!open) return
        const onPointer = (event: PointerEvent) => { if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false) }
        const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); buttonRef.current?.focus() } }
        document.addEventListener("pointerdown", onPointer)
        document.addEventListener("keydown", onKey)
        return () => {
            document.removeEventListener("pointerdown", onPointer)
            document.removeEventListener("keydown", onKey)
        }
    }, [open])

    return (
        <div ref={wrapperRef} className="relative" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setOpen(o => !o)}
                aria-expanded={open}
                aria-controls="account-menu"
                className="flex h-11 items-center gap-2 rounded-xl pl-1.5 pr-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
                <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-black text-secondary">{initials(user.name)}</span>
                <span className="max-w-32 truncate"><span className="sr-only">Account menu for </span>{user.name.split(" ")[0]}</span>
                <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
                <div id="account-menu" className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 text-secondary shadow-[0_20px_50px_-16px_rgba(15,23,42,0.35)]">
                    <div className="border-b border-slate-100 px-3 pb-2.5 pt-1.5">
                        <p className="truncate text-sm font-bold">{user.name}</p>
                        <p className="truncate text-xs text-slate-500">{user.email}</p>
                    </div>
                    <ul className="pt-1.5">
                        <li><Link href="/account" onClick={() => setOpen(false)} className={itemClass}><LayoutDashboard aria-hidden="true" className="h-4 w-4 text-[#B93800]" />My account</Link></li>
                        <li><Link href="/account/orders" onClick={() => setOpen(false)} className={itemClass}><Package aria-hidden="true" className="h-4 w-4 text-[#B93800]" />My orders</Link></li>
                        <li className="mt-1 border-t border-slate-100 pt-1">
                            <LogoutButton onDone={() => setOpen(false)} className={`${itemClass} hover:bg-red-50 hover:text-red-700`}><LogOut aria-hidden="true" className="h-4 w-4" />Log out</LogoutButton>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    )
}
