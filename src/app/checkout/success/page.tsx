import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, ClipboardCheck, PackageOpen, Truck, Wallet } from "lucide-react"
import { focusRing } from "@/components/forms/styles"
import { requireUser } from "@/server/queries/account"

export const metadata: Metadata = { title: "Order placed | Pet Shop" }

const NEXT_STEPS = [
    { icon: ClipboardCheck, title: "We confirm your order", text: "Our team checks stock and confirms it, usually within a few hours." },
    { icon: PackageOpen, title: "We pack it with care", text: "You can follow every step in My orders." },
    { icon: Truck, title: "It's on the way", text: "Our delivery partner brings it to your door." },
    { icon: Wallet, title: "Pay on delivery", text: "Have the total ready in cash when it arrives." },
]

type Props = { searchParams: Promise<{ order?: string }> }

export default async function CheckoutSuccessPage({ searchParams }: Props) {
    await requireUser("/account/orders")
    const raw = (await searchParams).order?.toUpperCase()
    // Only show values that look like a real order number
    const orderNumber = raw && /^PC-\d{4,}$/.test(raw) ? raw : null

    return (
        <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-2xl rounded-3xl border border-stone-200 bg-white p-6 text-center md:p-10">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 aria-hidden="true" className="h-9 w-9" /></span>
                <h1 className="mt-5 text-3xl font-black tracking-tight text-secondary md:text-4xl">Thank you! Your order is placed.</h1>
                {orderNumber ? (
                    <p className="mt-3 text-slate-600">Your order number is <strong className="rounded-lg bg-orange-50 px-2 py-0.5 font-black text-[#B93800]">{orderNumber}</strong>. Keep it handy if you contact us.</p>
                ) : (
                    <p className="mt-3 text-slate-600">You can find your order number in My orders.</p>
                )}

                <ol className="mt-8 grid gap-3 text-left sm:grid-cols-2">
                    {NEXT_STEPS.map(({ icon: Icon, title, text }, index) => (
                        <li key={title} className="flex gap-3 rounded-2xl bg-[#fffaf3] p-4">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#B93800]"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                            <div>
                                <p className="text-sm font-bold text-secondary"><span className="sr-only">Step {index + 1}: </span>{title}</p>
                                <p className="mt-0.5 text-sm text-slate-600">{text}</p>
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link href={orderNumber ? `/account/orders/${orderNumber}` : "/account/orders"} className={`inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-secondary ${focusRing}`}>View your order</Link>
                    <Link href="/shop" className={`inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 px-6 text-sm font-bold text-secondary hover:bg-slate-50 ${focusRing}`}>Continue shopping</Link>
                </div>
                <p className="mt-6 rounded-xl bg-orange-50 p-3 text-xs text-slate-600"><strong>Demo only:</strong> no real order was created. The link shows a sample order, and your cart was kept so you can try again.</p>
            </div>
        </div>
    )
}
