import type { District } from "@/lib/account"

// Demo delivery fees in cents. Later these come from a settings collection
// and the server works out the real fee when the order is placed.
export const FREE_DELIVERY_FROM = 1000000 // Rs 10,000
const COLOMBO_AREA_FEE = 35000 // Rs 350
const OTHER_DISTRICT_FEE = 50000 // Rs 500
const COLOMBO_AREA: District[] = ["Colombo", "Gampaha", "Kalutara"]

export function deliveryFee(district: District | undefined, subtotal: number) {
    if (!district) return null
    if (subtotal >= FREE_DELIVERY_FROM) return 0
    return COLOMBO_AREA.includes(district) ? COLOMBO_AREA_FEE : OTHER_DISTRICT_FEE
}

export const deliveryEstimate = (district: District) => (COLOMBO_AREA.includes(district) ? "1–2 working days" : "2–4 working days")
