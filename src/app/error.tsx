"use client"

import { useEffect } from "react"
import Link from "next/link"
import { RotateCcw } from "lucide-react"

// Shown when a page crashes while rendering (e.g. the DB is down).
// The real error stays in the server logs; users only see a friendly message.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#fffaf3] px-4">
            <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
                <h1 className="text-2xl font-black tracking-tight text-secondary">Something went wrong</h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    We couldn&apos;t load this page right now. Please try again in a moment.
                </p>
                {error.digest && <p className="mt-2 text-xs text-slate-400">Error code: {error.digest}</p>}
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={reset}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                    >
                        <RotateCcw aria-hidden="true" className="h-4 w-4" />
                        Try again
                    </button>
                    <Link
                        href="/"
                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-bold text-secondary hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                        Go to home page
                    </Link>
                </div>
            </div>
        </main>
    )
}
