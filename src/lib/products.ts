// Product shapes used by pages and components. These are the "public" versions
// built from the DB documents in src/server/queries/products.ts.

import type { CartProduct } from "@/lib/cart"

export const PET_TYPES = ["dog", "cat", "bird", "rabbit", "fish"] as const
export type PetType = (typeof PET_TYPES)[number]

export const PET_LABELS: Record<PetType, { singular: string; plural: string }> = {
    dog: { singular: "Dog", plural: "Dogs" },
    cat: { singular: "Cat", plural: "Cats" },
    bird: { singular: "Bird", plural: "Birds" },
    rabbit: { singular: "Rabbit", plural: "Rabbits" },
    fish: { singular: "Fish", plural: "Fish" },
}

export const isPetType = (value: unknown): value is PetType => PET_TYPES.includes(value as PetType)

export type ProductVariant = {
    sku: string
    label: string // pack size, e.g. "1.1 kg"
    price: number // cents
    salePrice?: number // cents, lower than price when on sale
    inStock: boolean
}

export type Product = {
    id: string
    slug: string
    name: string
    brand?: string
    category: { name: string; slug: string }
    petTypes: PetType[]
    description: string
    ingredients: string[]
    feedingGuide?: string
    image: string
    images: { url: string; alt?: string }[]
    variants: ProductVariant[]
}

// Preview values only; replace pricing with verified catalog data.
export const CATALOG_DEMO_NOTE = "Demo prices. Contact us for current pricing and availability."

export const productHref = (product: Pick<Product, "slug">) => `/shop/${product.slug}`

// What a customer actually pays for a variant
export const variantPrice = (variant: ProductVariant) => variant.salePrice ?? variant.price

// First variant that is in stock, otherwise the first one
export const defaultVariant = (product: Product) => product.variants.find(v => v.inStock) ?? product.variants[0]

export const isInStock = (product: Product) => product.variants.some(v => v.inStock)

export const lowestPrice = (product: Product) => Math.min(...product.variants.map(variantPrice))

export const hasPriceRange = (product: Product) => new Set(product.variants.map(variantPrice)).size > 1

// Small label above product names, e.g. "Cat Food" or "Dog & Cat Food"
export function productKicker(product: Pick<Product, "petTypes" | "category">) {
    const pets = product.petTypes.map(pet => PET_LABELS[pet].singular).join(" & ")
    return pets ? `${pets} ${product.category.name}` : product.category.name
}

// What gets saved in the browser cart for one pack size
export function toCartProduct(product: Product, variant: ProductVariant): CartProduct {
    return {
        sku: variant.sku,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        variantLabel: variant.label,
        category: productKicker(product),
        price: variantPrice(variant),
        image: product.image,
    }
}
