import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AuthShell } from "@/components/auth/AuthShell"
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm"
import { focusRing } from "@/components/forms/styles"

export const metadata: Metadata = { title: "Forgot password | Pet Shop" }

export default function ForgotPasswordPage() {
    return (
        <AuthShell
            title="Forgot your password?"
            subtitle="Enter the email you signed up with and we'll send you a link to set a new one."
            footer={<Link href="/login" className={`inline-flex items-center gap-1.5 rounded font-bold text-[#B93800] hover:underline ${focusRing}`}><ArrowLeft aria-hidden="true" className="h-4 w-4" />Back to login</Link>}
        >
            <ForgotPasswordForm />
        </AuthShell>
    )
}
