// All prices are stored as whole numbers in cents (1 rupee = 100 cents).
// Rs 2,699.00 -> 269900. Never do price math with decimals like 26.99.

export const CURRENCY = "LKR"

const wholeRupees = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 })
const withCents = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// 269900 -> "Rs 2,699", 269950 -> "Rs 2,699.50"
export function formatLKR(cents: number): string {
    const formatter = cents % 100 === 0 ? wholeRupees : withCents
    return `Rs ${formatter.format(cents / 100)}`
}

// For admin forms where people type rupees: "2699.5" -> 269950
export function rupeesToCents(rupees: number | string): number {
    const value = typeof rupees === "string" ? Number(rupees.replace(/,/g, "")) : rupees
    if (!Number.isFinite(value)) throw new Error(`Invalid rupee amount: ${rupees}`)
    return Math.round(value * 100)
}

export const isCents = (value: number) => Number.isSafeInteger(value) && value >= 0
