import type { ReactNode } from "react"
import { Phone } from "lucide-react"
import { formatAddressLines, type AddressFields } from "@/lib/account"

// 0771234567 -> 077 123 4567
export const formatPhone = (phone: string) => phone.replace(/^(\+94|0)(\d{2})(\d{3})(\d{4})$/, (_, p, a, b, c) => `${p === "+94" ? "+94 " : "0"}${a} ${b} ${c}`)

export function AddressCard({ address, badge, actions }: { address: AddressFields; badge?: ReactNode; actions?: ReactNode }) {
    return (
        <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                    <p className="font-bold text-secondary">{address.fullName}</p>
                    {badge}
                </div>
                <address className="mt-2 text-sm not-italic leading-relaxed text-slate-600">
                    {formatAddressLines(address).map(line => <span key={line} className="block">{line}</span>)}
                </address>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600"><Phone aria-hidden="true" className="h-3.5 w-3.5" />{formatPhone(address.phone)}</p>
            </div>
            {actions && <div className="mt-4 flex flex-wrap gap-1 border-t border-slate-100 pt-3">{actions}</div>}
        </div>
    )
}
