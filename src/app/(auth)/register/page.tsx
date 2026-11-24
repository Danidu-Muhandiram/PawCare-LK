import type { Metadata } from "next"
import Link from "next/link"
import { AuthShell } from "@/components/auth/AuthShell"
import { RegisterForm } from "@/components/auth/RegisterForm"
import { focusRing } from "@/components/forms/styles"
import { safeNextPath } from "@/lib/form"

export const metadata: Metadata = { title: "Create an account | Pet Shop" }

type Props = { searchParams: Promise<{ next?: string | string[] }> }

export default async function RegisterPage({ searchParams }: Props) {
    const next = safeNextPath((await searchParams).next)
    const loginHref = next === "/account" ? "/login" : `/login?next=${encodeURIComponent(next)}`

    return (
        <AuthShell
            image={{ src: "https://res.cloudinary.com/dm-assets/image/upload/v1795290201/petcare.lk/images/new-cat.png", width: 422, height: 591 }}
            title="Create your account"
            subtitle="It only takes a minute. Save your details and track every order."
            footer={<>Already have an account? <Link href={loginHref} className={`rounded font-bold text-[#B93800] hover:underline ${focusRing}`}>Log in</Link></>}
        >
            <RegisterForm next={next} />
        </AuthShell>
    )
}
