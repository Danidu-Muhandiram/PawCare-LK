import { z } from "zod"
import { SRI_LANKA_DISTRICTS, phone } from "./common"

export const addressInput = z.object({
    fullName: z.string().trim().min(2).max(80),
    phone,
    line1: z.string().trim().min(3).max(120),
    line2: z.string().trim().max(120).optional(),
    city: z.string().trim().min(2).max(60),
    district: z.enum(SRI_LANKA_DISTRICTS),
    postalCode: z.string().trim().regex(/^\d{5}$/, "Postal code must be 5 digits").optional(),
    isDefault: z.boolean().default(false),
})

export type AddressInput = z.infer<typeof addressInput>
