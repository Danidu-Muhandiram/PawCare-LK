import { z } from "zod"

// Lists shared by the Mongoose models and the zod input schemas,
// so both always agree on the allowed values.

export const PRODUCT_STATUSES = ["draft", "active", "archived"] as const
export const ORDER_STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"] as const
export const PAYMENT_STATUSES = ["unpaid", "pending", "paid", "failed", "refunded"] as const
export const PAYMENT_METHODS = ["cod", "payhere", "bank_transfer"] as const
export const PAYMENT_RECORD_STATUSES = ["pending", "succeeded", "failed", "refunded"] as const
export const INVENTORY_REASONS = ["initial", "restock", "sale", "cancel", "return", "adjustment", "damaged"] as const
export const INQUIRY_TYPES = ["contact", "service", "product"] as const
export const INQUIRY_STATUSES = ["new", "in_progress", "closed"] as const

export const SRI_LANKA_DISTRICTS = [
    "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo", "Galle", "Gampaha", "Hambantota",
    "Jaffna", "Kalutara", "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar", "Matale",
    "Matara", "Monaragala", "Mullaitivu", "Nuwara Eliya", "Polonnaruwa", "Puttalam", "Ratnapura",
    "Trincomalee", "Vavuniya",
] as const

export const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id")

export const slug = z
    .string()
    .trim()
    .toLowerCase()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes only")

// Money in cents, e.g. 269900 for Rs 2,699
export const cents = z.number().int("Amount must be in whole cents").min(0).max(100_000_000)

// Sri Lankan phone: 0771234567, 077 123 4567 or +94771234567
export const phone = z
    .string()
    .trim()
    .transform(value => value.replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^(?:\+94|0)\d{9}$/, "Enter a valid Sri Lankan phone number"))
