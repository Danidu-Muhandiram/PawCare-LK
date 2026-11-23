import "server-only"
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose"
import { PET_TYPES } from "@/lib/products"
import { PRODUCT_STATUSES } from "@/lib/schemas/common"
import { wholeNumber } from "./shared"

// One pack size of a product. Each one has its own SKU, price and stock.
const variantSchema = new Schema(
    {
        sku: { type: String, required: true, uppercase: true, trim: true },
        label: { type: String, required: true, trim: true },
        price: { type: Number, required: true, min: 0, validate: wholeNumber }, // cents
        salePrice: { type: Number, min: 0, validate: wholeNumber }, // cents
        stock: { type: Number, required: true, min: 0, default: 0, validate: wholeNumber },
        isActive: { type: Boolean, default: true },
    },
    { _id: false },
)

const productSchema = new Schema(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
        brand: { type: String, trim: true },
        category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
        petTypes: { type: [{ type: String, enum: PET_TYPES }], required: true },
        description: { type: String, required: true },
        ingredients: { type: [String], default: [] },
        feedingGuide: String,
        images: {
            type: [{ _id: false, url: { type: String, required: true }, alt: String }],
            default: [],
        },
        // Products that were ever ordered get archived, never deleted
        status: { type: String, enum: PRODUCT_STATUSES, default: "draft" },
        variants: {
            type: [variantSchema],
            validate: [
                { validator: (v: unknown[]) => v.length > 0, message: "A product needs at least one variant" },
                {
                    validator: (v: { sku: string }[]) => new Set(v.map(x => x.sku)).size === v.length,
                    message: "Variant SKUs must be unique within a product",
                },
                {
                    validator: (v: { price: number; salePrice?: number | null }[]) =>
                        v.every(x => x.salePrice == null || x.salePrice < x.price),
                    message: "Sale price must be lower than the normal price",
                },
            ],
        },
    },
    { timestamps: true },
)

// SKUs must be unique across all products
productSchema.index({ "variants.sku": 1 }, { unique: true })
// Shop listing filters
productSchema.index({ status: 1, petTypes: 1 })
productSchema.index({ status: 1, category: 1 })
// Search box
productSchema.index({ name: "text", brand: "text" })

export type ProductDoc = InferSchemaType<typeof productSchema>
type ProductModel = Model<ProductDoc>

export const Product: ProductModel = (models.Product as ProductModel) ?? model<ProductDoc>("Product", productSchema)
