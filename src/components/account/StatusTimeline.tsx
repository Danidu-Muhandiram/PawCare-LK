import { Check, X } from "lucide-react"
import { formatDateTime, ORDER_STATUS_LABELS, type Order, type OrderStatus } from "@/lib/account"

const STEPS: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"]

const STEP_TEXT: Record<OrderStatus, string> = {
    pending: "Order placed",
    confirmed: "Confirmed by our team",
    processing: "Packing your items",
    shipped: "On the way",
    delivered: "Delivered",
    cancelled: "Cancelled",
}

// Shows every step of the order. Done steps get a time, the next steps are greyed out.
export function StatusTimeline({ order }: { order: Order }) {
    const reached = new Map(order.statusHistory.map(entry => [entry.status, entry]))
    const cancelled = order.status === "cancelled"
    // A cancelled order only shows the steps it actually went through
    const steps = cancelled ? [...order.statusHistory.map(entry => entry.status)] : STEPS
    const currentIndex = steps.indexOf(order.status)

    return (
        <ol className="space-y-0">
            {steps.map((status, index) => {
                const entry = reached.get(status)
                const done = index <= currentIndex
                const isLast = index === steps.length - 1
                const isCancel = status === "cancelled"
                return (
                    <li key={status} className="relative flex gap-3 pb-5 last:pb-0">
                        {!isLast && <span aria-hidden="true" className={`absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-0.5 ${index < currentIndex ? "bg-primary" : "bg-slate-200"}`} />}
                        <span className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${isCancel ? "bg-slate-500 text-white" : done ? "bg-primary text-white" : "border-2 border-slate-200 bg-white"}`}>
                            {isCancel ? <X aria-hidden="true" className="h-4 w-4" /> : done && <Check aria-hidden="true" className="h-4 w-4" />}
                        </span>
                        <div className="min-w-0 pt-0.5">
                            <p className={`text-sm font-bold ${done ? "text-secondary" : "text-slate-400"}`}>
                                {STEP_TEXT[status]}
                                <span className="sr-only">{done ? " (done)" : " (not yet)"}</span>
                            </p>
                            {entry && <p className="text-xs text-slate-500"><time dateTime={entry.at}>{formatDateTime(entry.at)}</time></p>}
                            {entry?.note && <p className="mt-1 text-sm text-slate-600">{entry.note}</p>}
                            {!entry && !done && <p className="text-xs text-slate-400">{ORDER_STATUS_LABELS[status]} soon</p>}
                        </div>
                    </li>
                )
            })}
        </ol>
    )
}
