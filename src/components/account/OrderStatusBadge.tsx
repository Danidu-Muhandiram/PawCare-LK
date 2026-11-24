import { ORDER_STATUS_LABELS, type OrderStatus } from "@/lib/account"

const STYLES: Record<OrderStatus, string> = {
    pending: "bg-amber-50 text-amber-800 ring-amber-200",
    confirmed: "bg-sky-50 text-sky-800 ring-sky-200",
    processing: "bg-sky-50 text-sky-800 ring-sky-200",
    shipped: "bg-violet-50 text-violet-800 ring-violet-200",
    delivered: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    cancelled: "bg-slate-100 text-slate-600 ring-slate-200",
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${STYLES[status]}`}>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            {ORDER_STATUS_LABELS[status]}
        </span>
    )
}
