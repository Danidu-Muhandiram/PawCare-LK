"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, LogOut, MapPin, Package, UserRound } from "lucide-react"
import { focusRing } from "@/components/forms/styles"

const LINKS = [
    { href: "/account", label: "Overview", icon: LayoutDashboard },
    { href: "/account/orders", label: "Orders", icon: Package },
    { href: "/account/addresses", label: "Addresses", icon: MapPin },
    { href: "/account/profile", label: "Profile", icon: UserRound },
]

// Sidebar on desktop, a row of scrollable tabs on mobile
export function AccountNav() {
    const pathname = usePathname()
    const isActive = (href: string) => (href === "/account" ? pathname === href : pathname.startsWith(href))

    return (
        <nav aria-label="Account" className="min-w-0 lg:sticky lg:top-6">
            <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:rounded-3xl lg:border lg:border-stone-200 lg:bg-white lg:p-3">
                {LINKS.map(({ href, label, icon: Icon }) => {
                    const active = isActive(href)
                    return (
                        <li key={href} className="shrink-0">
                            <Link
                                href={href}
                                aria-current={active ? "page" : undefined}
                                className={`flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-xl border px-4 text-sm font-semibold transition-colors lg:border-transparent lg:px-3 ${focusRing} ${active ? "border-primary/25 bg-orange-50 text-[#B93800]" : "border-slate-200 bg-white text-slate-600 hover:bg-orange-50/60 hover:text-secondary lg:bg-transparent"}`}
                            >
                                <Icon aria-hidden="true" className="h-4 w-4" />
                                {label}
                            </Link>
                        </li>
                    )
                })}
                <li className="shrink-0 lg:mt-2 lg:border-t lg:border-slate-100 lg:pt-2">
                    {/* TODO: sign out with Better Auth. For now it just goes to the login page. */}
                    <Link href="/login" className={`flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700 lg:border-transparent lg:bg-transparent lg:px-3 ${focusRing}`}>
                        <LogOut aria-hidden="true" className="h-4 w-4" />
                        Log out
                    </Link>
                </li>
            </ul>
        </nav>
    )
}
