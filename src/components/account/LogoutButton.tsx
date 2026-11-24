"use client"

import { useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { demoSignOut } from "@/server/actions/demo-session"

export function LogoutButton({ className, children, onDone }: { className: string; children: ReactNode; onDone?: () => void }) {
    const router = useRouter()
    const [pending, setPending] = useState(false)

    const logout = async () => {
        setPending(true)
        // TODO: call Better Auth sign-out instead of the demo session
        await demoSignOut()
        onDone?.()
        router.push("/")
        router.refresh()
    }

    return (
        <button type="button" onClick={logout} disabled={pending} className={`${className} disabled:opacity-60`}>
            {children}
        </button>
    )
}
