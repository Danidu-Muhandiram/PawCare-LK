import type { Metadata } from "next"
import Link from "next/link"
import { AuthShell } from "@/components/auth/AuthShell"
import { LoginForm } from "@/components/auth/LoginForm"
import { focusRing } from "@/components/forms/styles"
import { safeNextPath } from "@/lib/form"

export const metadata: Metadata = { title: "Log in | Pet Shop" }

type Props = { searchParams: Promise<{ next?: string | string[] }> }

export default async function LoginPage({ searchParams }: Props) {
    // Where to send the customer after login, e.g. /login?next=/checkout
    const next = safeNextPath((await searchParams).next)
    const registerHref = next === "/account" ? "/register" : `/register?next=${encodeURIComponent(next)}`

    return (
        <AuthShell
            title="Welcome back"
            subtitle="Log in to check out faster and keep track of your orders."
            footer={<>New to Pet Shop? <Link href={registerHref} className={`rounded font-bold text-[#B93800] hover:underline ${focusRing}`}>Create an account</Link></>}
        >
            <LoginForm next={next} />
        </AuthShell>
    )
}
