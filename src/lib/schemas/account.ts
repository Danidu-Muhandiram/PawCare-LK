import { z } from "zod"
import { SRI_LANKA_DISTRICTS, phone } from "./common"

// Optional text fields come from forms as "" when left empty
const optionalText = (max: number) => z.string().trim().max(max).optional()

export const addressInput = z.object({
    fullName: z.string().trim().min(2, "Enter the receiver's name").max(80),
    phone,
    line1: z.string().trim().min(3, "Enter the house number and street").max(120),
    line2: optionalText(120),
    city: z.string().trim().min(2, "Enter the city or town").max(60),
    district: z.enum(SRI_LANKA_DISTRICTS, { error: "Choose a district" }),
    postalCode: z.union([z.literal(""), z.string().trim().regex(/^\d{5}$/, "Postal code must be 5 digits")]).optional(),
    isDefault: z.boolean().default(false),
})

export const profileInput = z.object({
    name: z.string().trim().min(2, "Enter your name").max(80),
    phone: z.union([z.literal(""), phone]).optional(),
})

export type AddressInput = z.infer<typeof addressInput>
export type ProfileInput = z.infer<typeof profileInput>
