"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

export type SessionUser = { name: string; email: string }

// Who is logged in, for client components like the header and cart.
// Checks again after every page change so it updates after login or logout.
// TODO: swap for Better Auth's useSession() later.
export function useCurrentUser() {
    const pathname = usePathname()
    const [state, setState] = useState<{ user: SessionUser | null; loaded: boolean }>({ user: null, loaded: false })

    useEffect(() => {
        let cancelled = false
        fetch("/api/me", { cache: "no-store" })
            .then(res => (res.ok ? res.json() : { user: null }))
            .then(data => { if (!cancelled) setState({ user: data.user ?? null, loaded: true }) })
            .catch(() => { if (!cancelled) setState({ user: null, loaded: true }) })
        return () => { cancelled = true }
    }, [pathname])

    return state
}
