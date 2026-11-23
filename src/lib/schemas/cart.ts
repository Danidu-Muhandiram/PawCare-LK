import { z } from "zod"

// The browser only ever sends which pack size and how many.
// Prices and stock are always looked up on the server.
export const cartItemInput = z.object({
    sku: z.string().trim().toUpperCase().min(3).max(40),
    quantity: z.number().int().min(1).max(99),
})

export const cartInput = z.object({
    items: z.array(cartItemInput).max(50),
})

export type CartItemInput = z.infer<typeof cartItemInput>
