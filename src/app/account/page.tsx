import Link from "next/link"
import { ArrowRight, HeartHandshake, MapPin, Package, ShoppingBag, UserRound } from "lucide-react"
import { AddressCard } from "@/components/account/AddressCard"
import { OrderRow, SectionCard } from "@/components/account/OrderRow"
import { focusRing } from "@/components/forms/styles"
import { isActiveOrder } from "@/lib/account"
import { getMyAddresses, getMyOrders } from "@/server/queries/account"

const linkClass = `inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-semibold text-[#B93800] hover:underline ${focusRing}`

const QUICK_LINKS = [
    { href: "/shop", label: "Continue shopping", icon: ShoppingBag },
    { href: "/account/orders", label: "Track an order", icon: Package },
    { href: "/account/profile", label: "Edit profile", icon: UserRound },
    { href: "/contact", label: "Get help", icon: HeartHandshake },
]

export default async function AccountOverviewPage() {
    const [orders, addresses] = await Promise.all([getMyOrders(), getMyAddresses()])
    const activeCount = orders.filter(order => isActiveOrder(order.status)).length
    const defaultAddress = addresses.find(address => address.isDefault)

    return (
        <div className="space-y-6">
            <dl className="grid grid-cols-3 gap-3">
                {[
                    { label: "Active orders", value: activeCount },
                    { label: "All orders", value: orders.length },
                    { label: "Saved addresses", value: addresses.length },
                ].map(stat => (
                    <div key={stat.label} className="rounded-2xl border border-stone-200 bg-white p-4">
                        <dt className="text-xs font-semibold text-slate-500 sm:text-sm">{stat.label}</dt>
                        <dd className="mt-1 text-2xl font-black tabular-nums text-secondary md:text-3xl">{stat.value}</dd>
                    </div>
                ))}
            </dl>

            <SectionCard title="Latest orders" action={orders.length > 0 && <Link href="/account/orders" className={linkClass}>View all<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>}>
                {orders.length === 0 ? (
                    <div className="rounded-2xl bg-slate-50 p-6 text-center">
                        <p className="font-bold text-secondary">No orders yet</p>
                        <p className="mt-1 text-sm text-slate-600">When you place an order, you can track it here.</p>
                        <Link href="/shop" className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-white hover:bg-secondary ${focusRing}`}>Start shopping</Link>
                    </div>
                ) : (
                    <ul className="space-y-3">
                        {orders.slice(0, 3).map(order => <li key={order.orderNumber}><OrderRow order={order} /></li>)}
                    </ul>
                )}
            </SectionCard>

            <div className="grid gap-6 md:grid-cols-2">
                <SectionCard title="Default delivery address" action={<Link href="/account/addresses" className={linkClass}>Manage</Link>}>
                    {defaultAddress ? (
                        <AddressCard address={defaultAddress} />
                    ) : (
                        <div className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">
                            <MapPin aria-hidden="true" className="mb-2 h-5 w-5 text-[#B93800]" />
                            No address saved yet. <Link href="/account/addresses" className="font-semibold text-[#B93800] hover:underline">Add one</Link> to check out faster.
                        </div>
                    )}
                </SectionCard>

                <SectionCard title="Quick links">
                    <ul className="grid grid-cols-2 gap-3">
                        {QUICK_LINKS.map(({ href, label, icon: Icon }) => (
                            <li key={href}>
                                <Link href={href} className={`flex h-full min-h-20 flex-col justify-between gap-2 rounded-2xl border border-slate-200 p-3 text-sm font-semibold text-secondary transition-colors hover:border-primary/30 hover:bg-orange-50/40 ${focusRing}`}>
                                    <Icon aria-hidden="true" className="h-5 w-5 text-[#B93800]" />
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </SectionCard>
            </div>
        </div>
    )
}
