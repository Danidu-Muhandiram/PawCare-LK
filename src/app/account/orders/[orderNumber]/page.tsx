import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, HeartHandshake } from "lucide-react"
import { AddressCard } from "@/components/account/AddressCard"
import { CancelOrderButton } from "@/components/account/CancelOrderButton"
import { SectionCard } from "@/components/account/OrderRow"
import { OrderStatusBadge } from "@/components/account/OrderStatusBadge"
import { StatusTimeline } from "@/components/account/StatusTimeline"
import { focusRing } from "@/components/forms/styles"
import { canCancelOrder, formatDate, itemCount, PAYMENT_METHOD_LABELS, PAYMENT_STATUS_LABELS } from "@/lib/account"
import { formatLKR } from "@/lib/money"
import { getMyOrder } from "@/server/queries/account"

type Props = { params: Promise<{ orderNumber: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { orderNumber } = await params
    return { title: `Order ${orderNumber.toUpperCase()}` }
}

export default async function OrderDetailsPage({ params }: Props) {
    const { orderNumber } = await params
    const order = await getMyOrder(orderNumber)
    if (!order) notFound()

    const count = itemCount(order)

    return (
        <div className="space-y-6">
            <Link href="/account/orders" className={`inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-[#B93800] hover:underline ${focusRing}`}>
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />Back to orders
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-stone-200 bg-white p-5 md:p-6">
                <div>
                    <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-2xl font-black tracking-tight text-secondary">Order {order.orderNumber}</h2>
                        <OrderStatusBadge status={order.status} />
                    </div>
                    <p className="mt-1 text-sm text-slate-600">
                        Placed on <time dateTime={order.createdAt}>{formatDate(order.createdAt)}</time> · {count} {count === 1 ? "item" : "items"}
                    </p>
                </div>
                <p className="text-2xl font-black tabular-nums text-secondary">{formatLKR(order.total)}</p>
            </div>

            <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
                <div className="space-y-6">
                    <SectionCard title="Items">
                        <ul className="divide-y divide-slate-100">
                            {order.items.map(item => (
                                <li key={item.sku} className="flex gap-3 py-4 first:pt-0 last:pb-0 sm:gap-4">
                                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F8F7F4] sm:h-20 sm:w-20">
                                        <Image src={item.image} alt="" fill sizes="80px" className="object-contain p-1.5" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <Link href={`/shop/${item.productSlug}`} className={`rounded font-bold leading-snug text-secondary hover:text-[#B93800] ${focusRing}`}>{item.name}</Link>
                                        <p className="mt-0.5 text-sm text-slate-500">{item.variantLabel}</p>
                                        <p className="mt-1 text-sm tabular-nums text-slate-600">{formatLKR(item.unitPrice)} × {item.quantity}</p>
                                    </div>
                                    <p className="shrink-0 font-bold tabular-nums text-secondary">{formatLKR(item.lineTotal)}</p>
                                </li>
                            ))}
                        </ul>
                        <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
                            <div className="flex justify-between gap-3 text-slate-600"><dt>Subtotal</dt><dd className="tabular-nums">{formatLKR(order.subtotal)}</dd></div>
                            <div className="flex justify-between gap-3 text-slate-600"><dt>Delivery</dt><dd className="tabular-nums">{order.deliveryFee === 0 ? "Free" : formatLKR(order.deliveryFee)}</dd></div>
                            {order.discount > 0 && <div className="flex justify-between gap-3 text-emerald-700"><dt>Discount</dt><dd className="tabular-nums">−{formatLKR(order.discount)}</dd></div>}
                            <div className="flex justify-between gap-3 border-t border-slate-100 pt-3 text-base font-black text-secondary"><dt>Total</dt><dd className="tabular-nums">{formatLKR(order.total)}</dd></div>
                        </dl>
                        <p className="mt-3 text-xs text-slate-500">Prices are what you paid when you placed the order.</p>
                    </SectionCard>

                    <div className="grid gap-6 md:grid-cols-2">
                        <SectionCard title="Delivery address">
                            <AddressCard address={order.shippingAddress} />
                        </SectionCard>
                        <SectionCard title="Payment">
                            <dl className="space-y-3 text-sm">
                                <div><dt className="text-slate-500">Method</dt><dd className="font-semibold text-secondary">{PAYMENT_METHOD_LABELS[order.paymentMethod]}</dd></div>
                                <div><dt className="text-slate-500">Status</dt><dd className="font-semibold text-secondary">{PAYMENT_STATUS_LABELS[order.paymentStatus]}</dd></div>
                                {order.paymentMethod === "cod" && order.paymentStatus === "unpaid" && order.status !== "cancelled" && (
                                    <p className="rounded-xl bg-orange-50 p-3 text-slate-600">Please have <strong className="text-secondary">{formatLKR(order.total)}</strong> ready when your order arrives.</p>
                                )}
                            </dl>
                        </SectionCard>
                    </div>
                </div>

                <div className="space-y-6">
                    <SectionCard title="Order status">
                        <StatusTimeline order={order} />
                        {canCancelOrder(order.status) && (
                            <div className="mt-5 border-t border-slate-100 pt-4">
                                <CancelOrderButton orderNumber={order.orderNumber} />
                                <p className="mt-2 text-xs text-slate-500">You can cancel until we start packing your order.</p>
                            </div>
                        )}
                    </SectionCard>
                    <div className="rounded-3xl border border-orange-100 bg-[#fffaf3] p-5">
                        <p className="flex items-center gap-2 font-bold text-secondary"><HeartHandshake aria-hidden="true" className="h-5 w-5 text-[#B93800]" />Need help with this order?</p>
                        <p className="mt-1 text-sm text-slate-600">Tell us your order number and we&apos;ll sort it out.</p>
                        <Link href="/contact" className={`mt-3 inline-flex min-h-11 items-center rounded-lg text-sm font-bold text-[#B93800] hover:underline ${focusRing}`}>Contact our team</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
