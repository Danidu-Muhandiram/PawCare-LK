import "server-only"
import { cache } from "react"
import { connectDB } from "@/server/db"
import { ProductModel } from "@/server/models/Product"
import type { Product } from "@/lib/products"

// Leave out mongo-only fields so the result can be passed to client components
const PUBLIC_FIELDS = { _id: 0, __v: 0, createdAt: 0, updatedAt: 0 }

// cache() stops the same query running twice in one request (e.g. metadata + page)
export const getProducts = cache(async (): Promise<Product[]> => {
    await connectDB()
    return ProductModel.find({}, PUBLIC_FIELDS).sort({ id: 1 }).lean<Product[]>()
})

export const getProductBySlug = cache(async (slug: string): Promise<Product | null> => {
    await connectDB()
    return ProductModel.findOne({ slug }, PUBLIC_FIELDS).lean<Product>()
})

export async function getRelatedProducts(product: Product): Promise<Product[]> {
    await connectDB()
    return ProductModel.find({ category: product.category, id: { $ne: product.id } }, PUBLIC_FIELDS)
        .sort({ id: 1 })
        .lean<Product[]>()
}
