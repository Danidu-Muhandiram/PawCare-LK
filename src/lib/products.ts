import type { CartProduct } from "@/lib/cart"

export type Product = CartProduct & {
    slug: string
    description: string
    ingredients?: string[]
    feedingGuide?: string
    availability?: "in-stock" | "out-of-stock"
    rating: number
    packSize?: string
    originalPrice?: number
    badge?: string | null
    badgeColor?: string
}

// Preview values only; replace pricing and ratings with verified catalog data.
export const CATALOG_DEMO_NOTE = "Demo prices and ratings. Contact us for current pricing and availability."

export const productHref = (product: Pick<Product, "slug">) => `/shop/${product.slug}`
