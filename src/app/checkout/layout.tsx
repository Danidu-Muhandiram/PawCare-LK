import type { Metadata } from "next"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"

export const metadata: Metadata = {
    title: "Checkout | Pet Shop",
    robots: { index: false, follow: false },
}

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="flex min-h-screen flex-col bg-white">
            <Header />
            {/* Short orange band so the white header stays readable */}
            <div className="bg-primary pb-6 pt-24 md:pt-28" style={{ backgroundImage: "radial-gradient(ellipse at 75% 40%, #ff762a 0%, #ff5710 42%, #ff4d00 78%)" }} />
            <div className="flex-1 bg-[#fffaf3]/60 py-6 md:py-10">{children}</div>
            <Footer />
        </main>
    )
}
