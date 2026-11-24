import type { Metadata } from "next"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"

// Login and account pages shouldn't show up in search results
export const metadata: Metadata = {
    robots: { index: false, follow: false },
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="flex min-h-screen flex-col bg-white">
            <Header />
            {children}
            <Footer />
        </main>
    )
}
