import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AuthShell } from "@/components/auth/AuthShell"
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm"
import { focusRing } from "@/components/forms/styles"

export const metadata: Metadata = { title: "Set a new password | Pet Shop" }

type Props = { searchParams: Promise<{ token?: string | string[] }> }

export default async function ResetPasswordPage({ searchParams }: Props) {
    const raw = (await searchParams).token
    const token = (Array.isArray(raw) ? raw[0] : raw)?.trim() || null

    return (
        <AuthShell
            title="Set a new password"
            subtitle="Choose a password you don't use on other sites."
            footer={<Link href="/login" className={`inline-flex items-center gap-1.5 rounded font-bold text-[#B93800] hover:underline ${focusRing}`}><ArrowLeft aria-hidden="true" className="h-4 w-4" />Back to login</Link>}
        >
            <ResetPasswordForm token={token} />
        </AuthShell>
    )
}
