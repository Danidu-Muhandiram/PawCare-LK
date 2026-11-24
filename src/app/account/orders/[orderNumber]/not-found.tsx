import Link from "next/link"
import { PackageSearch } from "lucide-react"
import { focusRing } from "@/components/forms/styles"

export default function OrderNotFound() {
    return (
        <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center md:p-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#B93800]"><PackageSearch aria-hidden="true" className="h-6 w-6" /></span>
            <h2 className="mt-4 text-xl font-bold text-secondary">We couldn&apos;t find that order</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">Check the order number, or find it in your list of orders.</p>
            <Link href="/account/orders" className={`mt-5 inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-secondary ${focusRing}`}>See all orders</Link>
        </div>
    )
}
