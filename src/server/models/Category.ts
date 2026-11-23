import "server-only"
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose"

const categorySchema = new Schema(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
        description: String,
        image: String,
        sortOrder: { type: Number, default: 0 },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true },
)

categorySchema.index({ isActive: 1, sortOrder: 1 })

export type CategoryDoc = InferSchemaType<typeof categorySchema>
type CategoryModel = Model<CategoryDoc>

// Reuse the model on hot reload instead of compiling it again
export const Category: CategoryModel = (models.Category as CategoryModel) ?? model<CategoryDoc>("Category", categorySchema)
