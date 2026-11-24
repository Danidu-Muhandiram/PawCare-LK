import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { focusRing } from "@/components/forms/styles"
import { formatDate, itemCount, type Order } from "@/lib/account"
import { formatLKR } from "@/lib/money"
import { OrderStatusBadge } from "./OrderStatusBadge"

// One order in a list. The whole row links to the order details.
export function OrderRow({ order }: { order: Order }) {
    const count = itemCount(order)
    const thumbs = order.items.slice(0, 3)

    return (
        <Link href={`/account/orders/${order.orderNumber}`} className={`group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary/30 hover:bg-orange-50/30 ${focusRing}`}>
            <div aria-hidden="true" className="hidden shrink-0 -space-x-3 sm:flex">
                {thumbs.map(item => (
                    <span key={item.sku} className="relative h-12 w-12 overflow-hidden rounded-xl border-2 border-white bg-[#F8F7F4]">
                        <Image src={item.image} alt="" fill sizes="48px" className="object-contain p-1" />
                    </span>
                ))}
            </div>
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="font-bold text-secondary">Order {order.orderNumber}</p>
                    <OrderStatusBadge status={order.status} />
                </div>
                <p className="mt-1 text-sm text-slate-600">
                    <time dateTime={order.createdAt}>{formatDate(order.createdAt)}</time> · {count} {count === 1 ? "item" : "items"}
                </p>
            </div>
            <p className="shrink-0 text-right font-black tabular-nums text-secondary">{formatLKR(order.total)}</p>
            <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
        </Link>
    )
}

export function SectionCard({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
    return (
        <section className="rounded-3xl border border-stone-200 bg-white p-5 md:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold tracking-tight text-secondary md:text-xl">{title}</h2>
                {action}
            </div>
            {children}
        </section>
    )
}
