import type { Metadata } from "next"
import Link from "next/link"
import { OrderRow, SectionCard } from "@/components/account/OrderRow"
import { focusRing } from "@/components/forms/styles"
import { isActiveOrder } from "@/lib/account"
import { getMyOrders } from "@/server/queries/account"

export const metadata: Metadata = { title: "Orders" }

const FILTERS = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "past", label: "Past" },
] as const

type Filter = (typeof FILTERS)[number]["value"]
type Props = { searchParams: Promise<{ filter?: string }> }

export default async function OrdersPage({ searchParams }: Props) {
    const requested = (await searchParams).filter
    const filter: Filter = FILTERS.some(f => f.value === requested) ? (requested as Filter) : "all"
    const orders = await getMyOrders()

    const matches = (value: Filter) => orders.filter(order => value === "all" || (value === "active") === isActiveOrder(order.status))
    const shown = matches(filter)

    return (
        <SectionCard title="Your orders">
            <nav aria-label="Filter orders" className="mb-5 flex flex-wrap gap-2">
                {FILTERS.map(f => {
                    const selected = f.value === filter
                    return (
                        <Link
                            key={f.value}
                            href={f.value === "all" ? "/account/orders" : `/account/orders?filter=${f.value}`}
                            aria-current={selected ? "page" : undefined}
                            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${focusRing} ${selected ? "border-primary bg-primary text-white" : "border-slate-200 text-slate-600 hover:border-primary/40 hover:text-secondary"}`}
                        >
                            {f.label}
                            <span className={`rounded-full px-1.5 text-xs tabular-nums ${selected ? "bg-white/20" : "bg-slate-100"}`}>{matches(f.value).length}</span>
                        </Link>
                    )
                })}
            </nav>

            {shown.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 p-8 text-center">
                    <p className="font-bold text-secondary">{filter === "active" ? "No orders on the way" : filter === "past" ? "No past orders yet" : "No orders yet"}</p>
                    <p className="mt-1 text-sm text-slate-600">{filter === "all" ? "When you place an order, you can track it here." : "Try another filter to see your other orders."}</p>
                    {filter === "all" && <Link href="/shop" className={`mt-4 inline-flex min-h-11 items-center rounded-xl bg-primary px-4 text-sm font-bold text-white hover:bg-secondary ${focusRing}`}>Start shopping</Link>}
                </div>
            ) : (
                <ul className="space-y-3">
                    {shown.map(order => <li key={order.orderNumber}><OrderRow order={order} /></li>)}
                </ul>
            )}
        </SectionCard>
    )
}
