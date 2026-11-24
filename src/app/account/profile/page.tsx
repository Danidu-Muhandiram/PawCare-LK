import type { Metadata } from "next"
import { ChangePasswordForm } from "@/components/account/ChangePasswordForm"
import { SectionCard } from "@/components/account/OrderRow"
import { ProfileForm } from "@/components/account/ProfileForm"
import { requireUser } from "@/server/queries/account"

export const metadata: Metadata = { title: "Profile" }

export default async function ProfilePage() {
    const user = await requireUser("/account/profile")
    return (
        <div className="space-y-6">
            <SectionCard title="Personal details">
                <ProfileForm user={user} />
            </SectionCard>
            <SectionCard title="Password">
                <ChangePasswordForm />
            </SectionCard>
        </div>
    )
}
