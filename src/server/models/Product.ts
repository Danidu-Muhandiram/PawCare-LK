import "server-only"
import { Schema, model, models, type Model } from "mongoose"
import type { Product } from "@/lib/products"

const productSchema = new Schema<Product>(
    {
        // Numeric id used by the cart, separate from Mongo's _id
        id: { type: Number, required: true, unique: true },
        slug: { type: String, required: true, unique: true, trim: true },
        name: { type: String, required: true, trim: true },
        category: { type: String, required: true, index: true },
        description: { type: String, required: true },
        price: { type: Number, required: true, min: 0 },
        originalPrice: { type: Number, min: 0 },
        rating: { type: Number, required: true, min: 0, max: 5 },
        image: { type: String, required: true },
        packSize: String,
        ingredients: [String],
        feedingGuide: String,
        availability: { type: String, enum: ["in-stock", "out-of-stock"] },
        badge: String,
        badgeColor: String,
    },
    {
        timestamps: true,
        // Turn off mongoose's built-in "id" getter so it doesn't clash with our id field
        id: false,
    },
)

// Reuse the model on hot reload instead of compiling it again
export const ProductModel: Model<Product> =
    (models.Product as Model<Product>) ?? model<Product>("Product", productSchema)
