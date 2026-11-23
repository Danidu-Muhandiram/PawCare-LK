import { z } from "zod"
import { PET_TYPES } from "@/lib/products"
import { PRODUCT_STATUSES, cents, objectId, slug } from "./common"

// Input schemas for the admin product and category forms

export const categoryInput = z.object({
    name: z.string().trim().min(2).max(60),
    slug,
    description: z.string().trim().max(500).optional(),
    image: z.url().optional(),
    sortOrder: z.number().int().min(0).default(0),
    isActive: z.boolean().default(true),
})

export const variantInput = z
    .object({
        sku: z
            .string()
            .trim()
            .toUpperCase()
            .regex(/^[A-Z0-9-]{3,40}$/, "SKU can only have letters, numbers and dashes"),
        label: z.string().trim().min(1).max(40),
        price: cents,
        salePrice: cents.optional(),
        stock: z.number().int().min(0).default(0),
        isActive: z.boolean().default(true),
    })
    .refine(v => v.salePrice === undefined || v.salePrice < v.price, {
        message: "Sale price must be lower than the normal price",
        path: ["salePrice"],
    })

export const productInput = z
    .object({
        name: z.string().trim().min(2).max(120),
        slug,
        brand: z.string().trim().max(60).optional(),
        category: objectId,
        petTypes: z.array(z.enum(PET_TYPES)).min(1, "Pick at least one pet type"),
        description: z.string().trim().min(10).max(2000),
        ingredients: z.array(z.string().trim().min(1)).default([]),
        feedingGuide: z.string().trim().max(2000).optional(),
        images: z.array(z.object({ url: z.url(), alt: z.string().trim().max(200).optional() })).min(1),
        status: z.enum(PRODUCT_STATUSES).default("draft"),
        variants: z.array(variantInput).min(1, "Add at least one pack size"),
    })
    .refine(p => new Set(p.variants.map(v => v.sku)).size === p.variants.length, {
        message: "Each pack size needs its own SKU",
        path: ["variants"],
    })

export type CategoryInput = z.infer<typeof categoryInput>
export type ProductInput = z.infer<typeof productInput>
