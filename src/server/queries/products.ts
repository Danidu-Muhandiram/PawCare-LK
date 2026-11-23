import "server-only"
import { cache } from "react"
import type { Types } from "mongoose"
import { connectDB } from "@/server/db"
import { Category, Product } from "@/server/models"
import type { ProductDoc } from "@/server/models/Product"
import type { PetType, Product as ProductView } from "@/lib/products"

type PopulatedProduct = Omit<ProductDoc, "category"> & {
    _id: Types.ObjectId
    category: { name: string; slug: string } | null
}

// Turns a DB document into the plain object the pages use.
// Leaves out stock numbers, internal fields and inactive pack sizes.
function toView(doc: PopulatedProduct): ProductView {
    return {
        id: String(doc._id),
        slug: doc.slug,
        name: doc.name,
        brand: doc.brand ?? undefined,
        category: doc.category ? { name: doc.category.name, slug: doc.category.slug } : { name: "Other", slug: "other" },
        petTypes: doc.petTypes as PetType[],
        description: doc.description,
        ingredients: doc.ingredients ?? [],
        feedingGuide: doc.feedingGuide ?? undefined,
        image: doc.images[0]?.url ?? "",
        images: doc.images.map(img => ({ url: img.url, alt: img.alt ?? undefined })),
        variants: doc.variants
            .filter(v => v.isActive)
            .map(v => ({
                sku: v.sku,
                label: v.label,
                price: v.price,
                salePrice: v.salePrice ?? undefined,
                inStock: v.stock > 0,
            })),
    }
}

async function findActive(filter: Record<string, unknown> = {}) {
    await connectDB()
    // Make sure Category is registered before populate
    void Category
    const docs = await Product.find({ status: "active", ...filter })
        .populate("category", "name slug")
        .sort({ createdAt: 1, _id: 1 })
        .lean<PopulatedProduct[]>()
    return docs.map(toView).filter(p => p.variants.length > 0)
}

// cache() stops the same query running twice in one request (e.g. metadata + page)
export const getProducts = cache(() => findActive())

export const getProductBySlug = cache(async (slug: string) => {
    const [product] = await findActive({ slug })
    return product ?? null
})

export async function getRelatedProducts(product: ProductView, limit = 6) {
    const related = await findActive({ petTypes: { $in: product.petTypes }, slug: { $ne: product.slug } })
    return related.slice(0, limit)
}
