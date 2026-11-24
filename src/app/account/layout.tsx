import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { AccountNav } from "@/components/account/AccountNav"
import { requireUser } from "@/server/queries/account"

export const metadata: Metadata = {
    title: { template: "%s | My account | Pet Shop", default: "My account | Pet Shop" },
    robots: { index: false, follow: false },
}

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
    // Logged-out visitors go to login and come back here afterwards
    const user = await requireUser("/account")
    const firstName = user.name.split(" ")[0]

    return (
        <main className="flex min-h-screen flex-col bg-white">
            <Header />
            <section className="relative isolate overflow-hidden bg-primary pb-7 pt-24 text-white md:pb-9 md:pt-28" style={{ backgroundImage: "radial-gradient(ellipse at 75% 40%, #ff762a 0%, #ff5710 42%, #ff4d00 78%)" }}>
                <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[32px] border-white/[0.04]" />
                <div className="container relative mx-auto px-4 md:px-8">
                    <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs font-semibold text-white/90 md:text-sm">
                        <Link href="/" className="rounded hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Home</Link>
                        <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>My account</span>
                    </nav>
                    <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-black leading-tight tracking-[-0.03em]">Hi, <span className="text-secondary">{firstName}</span></h1>
                    <p className="mt-1 text-sm text-white/90 md:text-base">Signed in as {user.email}</p>
                </div>
            </section>

            <section className="flex-1 bg-[#fffaf3]/60 py-6 md:py-10">
                <div className="container mx-auto grid items-start gap-6 px-4 md:px-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
                    <AccountNav />
                    <div className="min-w-0">{children}</div>
                </div>
            </section>
            <Footer />
        </main>
    )
}
